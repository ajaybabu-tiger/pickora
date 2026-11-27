import type { SupabaseClient } from '@supabase/supabase-js';
import { Product, GuideArticle, Category, Collection, StoreName } from '@/data/types';
import { PRODUCTS } from '@/data/products';
import { GUIDES } from '@/data/guides';
import { CATEGORIES } from '@/data/categories';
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
  const matched = CATEGORIES.find(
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
    categorySlug: String(item.category_slug || ''),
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
 */
export function mapProductToRow(product: Product) {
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
    product.originalPrice !== undefined && product.originalPrice !== null && !Number.isNaN(Number(product.originalPrice))
      ? Number(product.originalPrice)
      : null;
  const rating =
    product.rating !== undefined && product.rating !== null && !Number.isNaN(Number(product.rating))
      ? Number(product.rating)
      : null;
  const ratingCount =
    product.ratingCount !== undefined && product.ratingCount !== null && !Number.isNaN(Number(product.ratingCount))
      ? Math.round(Number(product.ratingCount))
      : null;

  return {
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
    editorial_review: product.editorialReview.trim(),
    specs: cleanSpecs,
    pros: cleanList(product.pros),
    cons: cleanList(product.cons),
    best_for: cleanList(product.bestFor),
    tags: cleanList(product.tags),
    published: Boolean(product.published),
    updated_at: new Date().toISOString(),
  };
}

export interface ProductMutationResult {
  success: boolean;
  data?: Product;
  error?: string;
  statusCode?: number;
}

export const productService = {
  /**
   * Fetches all published products for the public website from Supabase,
   * falling back to the curated local catalog when Supabase is empty or unseeded.
   */
  async getAll(): Promise<Product[]> {
    const client = getSupabaseClient();
    if (!client) return PRODUCTS.filter((p) => p.published !== false);

    try {
      const { data, error } = await client
        .from('products')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false });

      if (error || !data || data.length === 0) {
        if (error) {
          console.warn('Supabase query failed, falling back to local catalog:', error.message);
        }
        return PRODUCTS.filter((p) => p.published !== false);
      }

      return data.map(mapRowToProduct);
    } catch (err) {
      console.warn('Supabase getAll caught exception, falling back to local catalog:', err);
      return PRODUCTS.filter((p) => p.published !== false);
    }
  },

  /**
   * Fetches a single published product by slug for public product detail pages,
   * checking Supabase first and falling back to the curated local catalog.
   */
  async getBySlug(slug: string): Promise<Product | null> {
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

      if (error || !data) {
        return PRODUCTS.find((p) => p.slug === slug && p.published !== false) || null;
      }

      return mapRowToProduct(data);
    } catch (err) {
      console.warn('Supabase getBySlug caught exception, falling back to local catalog:', err);
      return PRODUCTS.find((p) => p.slug === slug && p.published !== false) || null;
    }
  },

  /**
   * Fetches all products (including drafts) using an authenticated admin Supabase client,
   * falling back to the curated local catalog when Supabase is unconfigured or empty.
   */
  async getAdminAll(adminClient: SupabaseClient<any> | null): Promise<{ data: Product[]; error?: string }> {
    if (!adminClient) {
      return { data: PRODUCTS };
    }

    try {
      const { data, error } = await adminClient
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error || !data || data.length === 0) {
        return { data: PRODUCTS };
      }

      return { data: data.map(mapRowToProduct) };
    } catch (err) {
      return {
        data: PRODUCTS,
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
   * Inserts or updates a product in `public.products` using the admin or anon client,
   * falling back to in-memory updates when Supabase is empty or unseeded.
   */
  async upsert(
    product: Product,
    adminClient: SupabaseClient<any> | null,
    options?: { autoDeduplicateSlug?: boolean }
  ): Promise<ProductMutationResult> {
    try {
      let finalSlug = slugify(product.slug || product.name);
      if (!finalSlug) {
        return { success: false, error: 'A valid product name or slug is required.', statusCode: 400 };
      }

      if (adminClient) {
        if (options?.autoDeduplicateSlug) {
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

        const payload = mapProductToRow({ ...product, slug: finalSlug });

        const { data, error } = await adminClient
          .from('products')
          .upsert(payload, { onConflict: 'id' })
          .select('*')
          .single();

        if (!error && data) {
          const savedProduct = mapRowToProduct(data);
          const existingIdx = PRODUCTS.findIndex((p) => p.id === savedProduct.id);
          if (existingIdx >= 0) {
            PRODUCTS[existingIdx] = savedProduct;
          } else {
            PRODUCTS.unshift(savedProduct);
          }
          return { success: true, data: savedProduct, statusCode: 200 };
        } else if (error) {
          console.warn('Supabase upsert failed, updating in-memory catalog:', error.message);
        }
      }

      // In-memory fallback
      const inMemoryProduct: Product = {
        ...product,
        slug: finalSlug,
        updatedAt: new Date().toISOString(),
      };
      const existingIdx = PRODUCTS.findIndex((p) => p.id === inMemoryProduct.id);
      if (existingIdx >= 0) {
        PRODUCTS[existingIdx] = inMemoryProduct;
      } else {
        PRODUCTS.unshift(inMemoryProduct);
      }

      return { success: true, data: inMemoryProduct, statusCode: 200 };
    } catch (err) {
      return {
        success: false,
        error: err instanceof Error ? err.message : 'Failed to save product.',
        statusCode: 500,
      };
    }
  },

  /**
   * Deletes a product from `public.products` using the admin client,
   * falling back to in-memory removal.
   */
  async delete(id: string, adminClient: SupabaseClient<any> | null): Promise<ProductMutationResult> {
    try {
      if (adminClient) {
        const { error } = await adminClient
          .from('products')
          .delete()
          .eq('id', id);

        if (error) {
          console.warn('Supabase delete failed, deleting from in-memory catalog:', error.message);
        }
      }

      const idx = PRODUCTS.findIndex((p) => p.id === id);
      if (idx >= 0) {
        PRODUCTS.splice(idx, 1);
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
    return CATEGORIES.find((c) => c.slug === slug) || null;
  },
};

export const collectionService = {
  getAll(): Collection[] {
    return COLLECTIONS;
  },
  getBySlug(slug: string): Collection | null {
    return COLLECTIONS.find((c) => c.slug === slug) || null;
  },
};
