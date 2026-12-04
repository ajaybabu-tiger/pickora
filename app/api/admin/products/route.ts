import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { createAuthenticatedSupabaseClient } from '@/lib/supabaseClient';
import { productService } from '@/lib/supabase';
import { Product } from '@/data/types';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const fetchCache = 'force-no-store';

function revalidatePublicCatalog(slug?: string, categorySlug?: string) {
  revalidatePath('/', 'layout');
  revalidatePath('/');
  revalidatePath('/finds');
  revalidatePath('/categories');
  if (categorySlug) {
    revalidatePath(`/categories/${categorySlug}`);
  }
  revalidatePath('/categories/[slug]', 'page');
  revalidatePath('/collections/[slug]', 'page');
  if (slug) {
    revalidatePath(`/finds/${slug}`);
  }
  revalidatePath('/finds/[slug]', 'page');
  revalidatePath('/compare');
  revalidatePath('/saved');
  revalidatePath('/api/products');
  revalidatePath('/sitemap.xml');
}

async function requireAdminClient(req: Request) {
  const authHeader = req.headers.get('authorization') || '';
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  const token = match?.[1]?.trim();

  if (!token) {
    return {
      error: NextResponse.json(
        { error: 'Authentication required. Please sign in with your Supabase admin account.' },
        { status: 401 }
      ),
    };
  }

  const client = createAuthenticatedSupabaseClient(token);
  if (!client) {
    return { error: NextResponse.json({ error: 'Supabase is not configured.' }, { status: 503 }) };
  }

  const { data, error } = await client.auth.getUser(token);
  if (error || !data?.user) {
    return {
      error: NextResponse.json(
        {
          error:
            error?.message ||
            'Invalid or expired Supabase admin session. Please sign in again.',
        },
        { status: 401 }
      ),
    };
  }

  return { client, user: data.user };
}

function validateProductPayload(body: Partial<Product>): string | null {
  if (!body.name?.trim()) return 'Product name is required.';
  if (!body.tagline?.trim()) return 'Tagline is required.';
  if (!body.category?.trim()) return 'Category is required.';
  if (body.price === undefined || body.price === null || Number.isNaN(Number(body.price)) || Number(body.price) <= 0) {
    return 'Selling price must be greater than 0.';
  }
  if (
    body.originalPrice !== undefined &&
    body.originalPrice !== null &&
    String(body.originalPrice) !== '' &&
    (Number.isNaN(Number(body.originalPrice)) || Number(body.originalPrice) < 0)
  ) {
    return 'Original price must be a valid positive number.';
  }
  if (!body.store?.trim()) return 'Store is required.';
  if (!body.affiliateUrl?.trim()) return 'Affiliate URL is required.';
  try {
    new URL(body.affiliateUrl.trim());
  } catch {
    return 'Affiliate URL must be a valid URL (including https://).';
  }
  if (!body.thumbnail?.trim()) return 'Thumbnail image is required.';
  if (!body.description?.trim()) return 'Description is required.';
  if (
    body.rating !== undefined &&
    body.rating !== null &&
    String(body.rating) !== '' &&
    (Number.isNaN(Number(body.rating)) || Number(body.rating) < 0 || Number(body.rating) > 5)
  ) {
    return 'Rating must be between 0 and 5.';
  }
  if (
    body.ratingCount !== undefined &&
    body.ratingCount !== null &&
    String(body.ratingCount) !== '' &&
    (Number.isNaN(Number(body.ratingCount)) || Number(body.ratingCount) < 0)
  ) {
    return 'Rating count must be 0 or greater.';
  }
  return null;
}

export async function GET(req: Request) {
  const auth = await requireAdminClient(req);
  if (auth.error) return auth.error;

  const { data, error } = await productService.getAdminAll(auth.client);
  if (error) {
    return NextResponse.json({ error }, { status: 500 });
  }

  return NextResponse.json({ products: data });
}

export async function POST(req: Request) {
  const auth = await requireAdminClient(req);
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const { isNew, ...product } = body as Product & { isNew?: boolean };

    const validationError = validateProductPayload(product);
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    const normalizedProduct: Product = {
      ...product,
      id: product.id?.trim() || `prod-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      lastVerifiedDate: product.lastVerifiedDate || new Date().toISOString().split('T')[0],
      editorialReview: typeof product.editorialReview === 'string' ? product.editorialReview : '',
      images: Array.isArray(product.images) ? product.images : [],
      specs: product.specs && typeof product.specs === 'object' ? product.specs : {},
      pros: Array.isArray(product.pros) ? product.pros : [],
      cons: Array.isArray(product.cons) ? product.cons : [],
      bestFor: Array.isArray(product.bestFor) ? product.bestFor : [],
      tags: Array.isArray(product.tags) ? product.tags : [],
    };

    const result = await productService.upsert(normalizedProduct, auth.client, {
      isNew: Boolean(isNew),
      autoDeduplicateSlug: Boolean(isNew),
    });

    if (!result.success) {
      return NextResponse.json(
        {
          error: result.error,
          code: result.code,
          details: result.details,
          hint: result.hint,
        },
        { status: result.statusCode || 500 }
      );
    }

    revalidatePublicCatalog(result.data?.slug, result.data?.categorySlug);
    return NextResponse.json({ success: true, data: result.data });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Invalid request payload.' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  const auth = await requireAdminClient(req);
  if (auth.error) return auth.error;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Product ID is required.' }, { status: 400 });
    }

    const result = await productService.delete(id, auth.client);
    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: result.statusCode || 500 });
    }

    revalidatePublicCatalog();
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to delete product.' },
      { status: 500 }
    );
  }
}
