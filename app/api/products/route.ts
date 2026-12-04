import { NextResponse } from 'next/server';
import { unstable_noStore as noStore } from 'next/cache';
import { productService } from '@/lib/supabase';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const fetchCache = 'force-no-store';

/**
 * GET /api/products
 * Public endpoint returning only published products from Supabase without caching.
 */
export async function GET() {
  noStore();
  const products = await productService.getAll();
  return NextResponse.json(
    { products },
    {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
        Pragma: 'no-cache',
        Expires: '0',
      },
    }
  );
}
