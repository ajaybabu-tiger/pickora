import { productService } from '@/lib/supabase';
import { CompareClient } from '@/components/CompareClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const fetchCache = 'force-no-store';

export const metadata = {
  title: 'Compare Finds — SHREORA',
  description: 'Side-by-side product comparison engine for verified gadgets, everyday tools, and lifestyle finds in India. Shop smarter, not harder.',
};

export default async function ComparePage() {
  const products = await productService.getAll();

  return <CompareClient allProducts={products} />;
}

