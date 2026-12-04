import { productService, categoryService } from '@/lib/supabase';
import { FindsCatalogClient } from '@/components/FindsCatalogClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const fetchCache = 'force-no-store';

export const metadata = {
  title: 'All Discoveries — SHREORA',
  description: 'Shop smarter, not harder. Explore curated products, clever desk setups, everyday carry tools, and worthwhile upgrades for Indian shoppers.',
};

export default async function FindsPage({
  searchParams,
}: {
  searchParams: { category?: string; filter?: string; q?: string };
}) {
  const [products, categories] = await Promise.all([
    productService.getAll(),
    Promise.resolve(categoryService.getAll()),
  ]);

  return (
    <FindsCatalogClient
      products={products}
      categories={categories}
      initialCategory={searchParams.category}
      initialFilter={searchParams.filter}
      initialQuery={searchParams.q}
    />
  );
}

