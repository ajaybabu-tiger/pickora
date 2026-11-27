import { NextResponse } from 'next/server';
import { productService } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

/**
 * GET /api/products
 * Public endpoint returning only published products from Supabase.
 */
export async function GET() {
  const products = await productService.getAll();
  return NextResponse.json({ products });
}
