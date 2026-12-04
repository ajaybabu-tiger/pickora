import { unstable_noStore as noStore } from 'next/cache';
import type { SupabaseClient } from '@supabase/supabase-js';
import { Product, GuideArticle, Category, Collection, StoreName } from '@/data/types';
import { PRODUCTS } from '@/data/products';
import { GUIDES } from '@/data/guides';
import { CATEGORIES, LEGACY_CATEGORIES } from '@/data/categories';
import { COLLECTIONS } from '@/data/collections';
import { slugify } from '@/lib/utils';
import {
  supabase,
  isSupabaseConfigured,
  getSupabaseClient,
  supabaseUrl,
  supabaseAnonKey,
} from './supabaseClient';

export { supabase, isSupabaseConfigured, supabaseUrl, supabaseAnonKey };
export const getSupabase = getSupabaseClient;

export const PRODUCT_IMAGES_BUCKET = 'product-images';

const VALID_STORES = new Set<StoreName>([
  'Amazon India',
  'Flipkart',
  'Myntra',
  'Tata CLiQ',
  'Official Store',
  'Other',
]);

function normalizeStore(store: unknown): StoreName {
  if (typeof store === 'string' && VALID_STORES.has(store as StoreName)) {
    return store as StoreName;
  }
  return 'Other';
}

export function resolveCategorySlug(category: string, providedSlug?: string): string {
  const allCats = [...CATEGORIES, ...LEGACY_CATEGORIES];
  const matched = allCats.find(
    (c) => c.name.toLowerCase() === category.trim().toLowerCase() || c.slug === providedSlug
  );
  if (matched) return matched.slug;
  return slugify(providedSlug || category || 'uncategorized') || 'uncategorized';
}

/**
 * Maps a row from `public.products` (snake_case) to the frontend `Product` model.
 */
export function mapRowToProduct(item: any): Product {
  const thumbnail = item.thumbnail || '';
  const images = Array.isArray(item.images)
    ? item.images.filter((url: unknown): url is string => typeof url === 'string' && url.length > 0)
    : [];

  return {
    id: String(item.id),
    slug: String(item.slug),
    name: String(item.name),
    tagline: String(item.tagline || ''),
    category: String(item.category || ''),
    categorySlug: resolveCategorySlug(
      String(item.category || ''),
      item.category_slug ? String(item.category_slug) : undefined
    ),
    price: Number(item.price) || 0,
    originalPrice:
      item.original_price !== null && item.original_price !== undefined
        ? Number(item.original_price)
        : undefined,
    lastVerifiedDate: item.last_verified_date || new Date().toISOString().split('T')[0],
    store: normalizeStore(item.store),
    affiliateUrl: String(item.affiliate_url || ''),
    rating:
      item.rating !== null && item.rating !== undefined
        ? Number(item.rating)
        : undefined,
    ratingCount:
      item.rating_count !== null && item.rating_count !== undefined
        ? Number(item.rating_count)
        : undefined,
    featured: Boolean(item.featured),
    trending: Boolean(item.trending),
    under999: Boolean(item.under_999),
    editorsPick: Boolean(item.editors_pick),
    newArrival: Boolean(item.new_arrival),
    thumbnail,
    images,
    description: String(item.description || ''),
    editorialReview: String(item.editorial_review || ''),
    specs:
      item.specs && typeof item.specs === 'object' && !Array.isArray(item.specs)
        ? item.specs
        : {},
    pros: Array.isArray(item.pros) ? item.pros : [],
    cons: Array.isArray(item.cons) ? item.cons : [],
    bestFor: Array.isArray(item.best_for) ? item.best_for : [],
    tags: Array.isArray(item.tags) ? item.tags : [],
    published: item.published ?? true,
    createdAt: item.created_at || new Date().toISOString(),
    updatedAt: item.updated_at || item.created_at || new Date().toISOString(),
  };
}

/**
 * Maps a frontend `Product` object to the exact `public.products` database columns.
 * Omits `created_at` on inserts so Postgres defaults apply, and conditionally
 * includes `editorial_review` only when the column exists in the target table.
 */
export function mapProductToRow(
  product: Product,
  options?: { isNew?: boolean; includeEditorialReview?: boolean }
) {
  const cleanSpecs: Record<string, string> = {};
  if (product.specs && typeof product.specs === 'object') {
    for (const [k, v] of Object.entries(product.specs)) {
      const key = k.trim();
      const val = String(v ?? '').trim();
      if (key && val) {
        cleanSpecs[key] = val;
      }
    }
  }

  const cleanList = (arr?: string[]) =>
    Array.isArray(arr) ? arr.map((s) => s.trim()).filter(Boolean) : [];

  const price = Number(product.price);
  const originalPrice =
    product.originalPrice !== undefined &&
    product.originalPrice !== null &&
    String(product.originalPrice) !== '' &&
    !Number.isNaN(Number(product.originalPrice))
      ? Number(product.originalPrice)
      : null;
  const rating =
    product.rating !== undefined &&
    product.rating !== null &&
    String(product.rating) !== '' &&
    !Number.isNaN(Number(product.rating))
      ? Number(product.rating)
      : null;
  const ratingCount =
    product.ratingCount !== undefined &&
    product.ratingCount !== null &&
    String(product.ratingCount) !== '' &&
    !Number.isNaN(Number(product.ratingCount))
      ? Math.round(Number(product.ratingCount))
      : 0;

  const row: Record<string, any> = {
    id: product.id.trim(),
    slug: product.slug.trim(),
    name: product.name.trim(),
    tagline: product.tagline.trim(),
    category: product.category.trim(),
    category_slug: resolveCategorySlug(product.category, product.categorySlug),
    price,
    original_price: originalPrice,
    last_verified_date: product.lastVerifiedDate || new Date().toISOString().split('T')[0],
    store: product.store,
    affiliate_url: product.affiliateUrl.trim(),
    rating,
    rating_count: ratingCount,
    featured: Boolean(product.featured),
    trending: Boolean(product.trending),
    under_999: Boolean(product.under999),
    editors_pick: Boolean(product.editorsPick),
    new_arrival: Boolean(product.newArrival),
    thumbnail: product.thumbnail.trim(),
    images: cleanList(product.images),
    description: product.description.trim(),
    specs: cleanSpecs,
    pros: cleanList(product.pros),
    cons: cleanList(product.cons),
    best_for: cleanList(product.bestFor),
    tags: cleanList(product.tags),
    published: Boolean(product.published),
  };

  if (options?.includeEditorialReview) {
    row.editorial_review = (product.editorialReview || '').trim();
  }

  if (!options?.isNew) {
    row.updated_at = new Date().toISOString();
  }

  return row;
}

export interface ProductMutationResult {
  success: boolean;
  data?: Product;
  error?: string;
  code?: string;
  details?: string | null;
  hint?: string | null;
  statusCode?: number;
}

let cachedHasEditorialReview: boolean | null = null;

async function hasEditorialReviewColumn(client: SupabaseClient<any>): Promise<boolean> {
  if (cachedHasEditorialReview !== null) return cachedHasEditorialReview;
  try {
    const { data, error } = await client.from('products').select('*').limit(1);
    if (!error && data && data.length > 0) {
      cachedHasEditorialReview = Object.prototype.hasOwnProperty.call(data[0], 'editorial_review');
      return cachedHasEditorialReview;
    }
    const { error: probeErr } = await client.from('products').select('editorial_review').limit(1);
    cachedHasEditorialReview = !probeErr;
    return cachedHasEditorialReview;
  } catch {
    return false;
  }
}

function formatSupabaseErrorMessage(error: {
  code?: string;
  message: string;
  details?: string | null;
  hint?: string | null;
}): string {
  const parts = [error.message];
  if (error.code === '42501') {
    parts.push(
      'RLS policy rejected this operation. Ensure you are signed in with an authenticated Supabase user and that RLS policies allow authenticated INSERT/SELECT/UPDATE on public.products.'
    );
  }
  if (error.details) parts.push(`Details: ${error.details}`);
  if (error.hint) parts.push(`Hint: ${error.hint}`);
  return parts.join(' — ');
}

export const productService = {
  /**
   * Fetches all published products for the public website from Supabase.
   * Falls back to local curated catalog only when Supabase is unconfigured.
   */
  async getAll(): Promise<Product[]> {
    noStore();
    const client = getSupabaseClient();
    if (!client) return PRODUCTS.filter((p) => p.published !== false);

    try {
      const { data, error } = await client
        .from('products')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Failed to fetch published products from Supabase:', error.message);
        return [];
      }

      return (data || []).map(mapRowToProduct);
    } catch (err) {
      console.error('Supabase getAll failed:', err);
      return [];
    }
  },

  /**
   * Fetches a single published product by slug for public product detail pages.
   */
  async getBySlug(slug: string): Promise<Product | null> {
    noStore();
    const client = getSupabaseClient();
    if (!client) {
      return PRODUCTS.find((p) => p.slug === slug && p.published !== false) || null;
    }

    try {
      const { data, error } = await client
        .from('products')
        .select('*')
        .eq('slug', slug)
        .eq('published', true)
        .maybeSingle();

      if (error) {
        console.error('Failed to fetch product by slug from Supabase:', error.message);
        return null;
      }

      return data ? mapRowToProduct(data) : null;
    } catch (err) {
      console.error('Supabase getBySlug failed:', err);
      return null;
    }
  },

  /**
   * Fetches all products (including drafts) using an authenticated admin Supabase client.
   */
  async getAdminAll(adminClient: SupabaseClient<any> | null): Promise<{ data: Product[]; error?: string }> {
    noStore();
    if (!adminClient) {
      return { data: [], error: 'Authenticated Supabase client is required.' };
    }

    try {
      const { data, error } = await adminClient
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        return { data: [], error: formatSupabaseErrorMessage(error) };
      }

      return { data: (data || []).map(mapRowToProduct) };
    } catch (err) {
      return {
        data: [],
        error: err instanceof Error ? err.message : 'Failed to load products from Supabase.',
      };
    }
  },

  /**
   * Ensures a URL-friendly slug is unique in `public.products`, appending -2, -3, etc. if needed.
   */
  async ensureUniqueSlug(
    desiredSlug: string,
    excludeId: string,
    adminClient: SupabaseClient<any> | null
  ): Promise<string> {
    const base = slugify(desiredSlug) || `product-${Date.now()}`;
    if (!adminClient) return base;

    const { data, error } = await adminClient
      .from('products')
      .select('id, slug')
      .ilike('slug', `${base}%`);

    if (error || !data) return base;

    const usedSlugs = new Set(
      data
        .filter((row: any) => row.id !== excludeId)
        .map((row: any) => String(row.slug).toLowerCase())
    );

    if (!usedSlugs.has(base.toLowerCase())) {
      return base;
    }

    let counter = 2;
    while (usedSlugs.has(`${base}-${counter}`.toLowerCase())) {
      counter += 1;
    }
    return `${base}-${counter}`;
  },

  /**
   * Inserts a new product or updates an existing product in `public.products`
   * using the authenticated admin client (RLS enforced). Never masks Supabase failures.
   */
  async upsert(
    product: Product,
    adminClient: SupabaseClient<any> | null,
    options?: { autoDeduplicateSlug?: boolean; isNew?: boolean }
  ): Promise<ProductMutationResult> {
    if (!adminClient) {
      return {
        success: false,
        error: 'Supabase is not configured or admin session is missing.',
        statusCode: 401,
      };
    }

    try {
      const isNew = Boolean(options?.isNew ?? options?.autoDeduplicateSlug);
      let finalSlug = slugify(product.slug || product.name);
      if (!finalSlug) {
        return { success: false, error: 'A valid product name or slug is required.', statusCode: 400 };
      }

      if (isNew || options?.autoDeduplicateSlug) {
        finalSlug = await this.ensureUniqueSlug(finalSlug, product.id, adminClient);
      } else {
        const { data: existingWithSlug } = await adminClient
          .from('products')
          .select('id')
          .eq('slug', finalSlug)
          .neq('id', product.id)
          .maybeSingle();

        if (existingWithSlug) {
          return {
            success: false,
            error: `Slug "${finalSlug}" is already in use by another product. Please choose a different slug.`,
            statusCode: 409,
          };
        }
      }

      const includeEditorial = await hasEditorialReviewColumn(adminClient);
      const payload = mapProductToRow(
        { ...product, slug: finalSlug },
        { isNew, includeEditorialReview: includeEditorial }
      );

      const executeWrite = async (rowPayload: Record<string, any>) => {
        if (isNew) {
          return adminClient
            .from('products')
            .insert(rowPayload)
            .select('*')
            .single();
        }
        return adminClient
          .from('products')
          .update(rowPayload)
          .eq('id', product.id.trim())
          .select('*')
          .single();
      };

      let { data, error, status } = await executeWrite(payload);

      // If schema cache reports an optional column doesn't exist, strip and retry once
      if (error?.code === 'PGRST204') {
        const match = error.message.match(/Could not find the '([^']+)' column/);
        const missingCol = match?.[1];
        if (missingCol && Object.prototype.hasOwnProperty.call(payload, missingCol)) {
          if (missingCol === 'editorial_review') {
            cachedHasEditorialReview = false;
          }
          const { [missingCol]: _omitted, ...cleanPayload } = payload;
          const retry = await executeWrite(cleanPayload);
          data = retry.data;
          error = retry.error;
          status = retry.status;
        }
      }

      if (error) {
        return {
          success: false,
          error: formatSupabaseErrorMessage(error),
          code: error.code,
          details: error.details,
          hint: error.hint,
          statusCode: status || (error.code === '42501' ? 403 : 400),
        };
      }

      if (!data) {
        return {
          success: false,
          error: 'Write completed but Supabase returned no record. Check SELECT RLS policy on public.products.',
          statusCode: 500,
        };
      }

      return { success: true, data: mapRowToProduct(data), statusCode: 200 };
    } catch (err) {
      return {
        success: false,
        error: err instanceof Error ? err.message : 'Failed to save product to Supabase.',
        statusCode: 500,
      };
    }
  },

  /**
   * Deletes a product from `public.products` using the authenticated admin client (RLS enforced).
   */
  async delete(id: string, adminClient: SupabaseClient<any> | null): Promise<ProductMutationResult> {
    if (!adminClient) {
      return {
        success: false,
        error: 'Supabase is not configured or admin session is missing.',
        statusCode: 401,
      };
    }

    try {
      const { error, status } = await adminClient
        .from('products')
        .delete()
        .eq('id', id);

      if (error) {
        return {
          success: false,
          error: formatSupabaseErrorMessage(error),
          code: error.code,
          details: error.details,
          hint: error.hint,
          statusCode: status || (error.code === '42501' ? 403 : 400),
        };
      }

      return { success: true, statusCode: 200 };
    } catch (err) {
      return {
        success: false,
        error: err instanceof Error ? err.message : 'Failed to delete product.',
        statusCode: 500,
      };
    }
  },
};

export const guideService = {
  async getAll(): Promise<GuideArticle[]> {
    return GUIDES.filter((g) => g.published !== false);
  },

  async getBySlug(slug: string): Promise<GuideArticle | null> {
    return GUIDES.find((g) => g.slug === slug) || null;
  },
};

export const categoryService = {
  getAll(): Category[] {
    return CATEGORIES;
  },
  getBySlug(slug: string): Category | null {
    return [...CATEGORIES, ...LEGACY_CATEGORIES].find((c) => c.slug === slug) || null;
  },
};

export const collectionService = {
  getAll(): Collection[] {
    return COLLECTIONS;
  },
  getBySlug(slug: string): Collection | null {
    if (slug === 'under-99' || slug === 'under-999') {
      return COLLECTIONS.find((c) => c.slug === 'under-999' || c.slug === 'under-99') || null;
    }
    return COLLECTIONS.find((c) => c.slug === slug) || null;
  },
};
