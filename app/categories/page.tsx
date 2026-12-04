import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { categoryService, productService } from '@/lib/supabase';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const fetchCache = 'force-no-store';

export const metadata = {
  title: 'Explore Categories — SHREORA',
  description: 'Discover. Choose. Enjoy. Browse SHREORA categories: Gadgets & Technology, Fashion & Accessories, Home & Living, Lifestyle, Beauty & Personal Care, and Everyday Essentials.',
};

const PASTEL_STYLES = [
  'bg-brand-lavender/55',
  'bg-brand-blush/60',
  'bg-white',
];

export default async function CategoriesPage() {
  const categories = categoryService.getAll();
  const products = await productService.getAll();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="rounded-3xl bg-gradient-to-r from-brand-lavender/80 via-white to-brand-blush/70 border border-brand-border p-8 sm:p-10 shadow-subtle max-w-none">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-purple">
          Curated Taxonomy
        </span>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-plum mt-1">
          Browse Categories
        </h1>
        <p className="text-sm text-brand-muted mt-2 max-w-2xl">
          Explore handpicked gadgets, fashion accessories, home essentials, and lifestyle discoveries organized across six main collections.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((cat, idx) => {
          const categoryProducts = products.filter((p) => p.categorySlug === cat.slug);
          const bgClass = PASTEL_STYLES[idx % PASTEL_STYLES.length];

          return (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className={`group flex flex-col rounded-3xl ${bgClass} border border-brand-border overflow-hidden shadow-subtle hover:shadow-cardHover hover:-translate-y-1 transition-all duration-300`}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-white">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-plum/75 via-brand-plum/15 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-lavender block mb-0.5">
                    {categoryProducts.length} {categoryProducts.length === 1 ? 'product' : 'products'}
                  </span>
                  <h2 className="font-display font-bold text-xl leading-tight text-white">
                    {cat.name}
                  </h2>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-brand-purple mb-2">
                    {cat.tagline}
                  </p>
                  <p className="text-xs text-brand-muted leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-brand-plum/10 flex items-center justify-between text-xs font-bold text-brand-plum group-hover:text-brand-purple transition-colors">
                  <span>Explore Category</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
