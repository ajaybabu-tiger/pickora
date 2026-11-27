import { productService, categoryService, guideService } from '@/lib/supabase';
import { HomeClient } from '@/components/HomeClient';

export const dynamic = 'force-dynamic'; // Always fetch fresh published products from Supabase

export default async function HomePage() {
  const [products, categories, guides] = await Promise.all([
    productService.getAll(),
    Promise.resolve(categoryService.getAll()),
    guideService.getAll(),
  ]);

  return (
    <HomeClient
      initialProducts={products}
      categories={categories}
      guides={guides}
    />
  );
}

