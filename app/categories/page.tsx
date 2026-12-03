import Link from 'next/link';
import { ArrowRight, Tag } from 'lucide-react';
import { categoryService, productService } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Explore Categories — SHREORA',
  description: 'Shop smarter, not harder. Browse curated product discovery categories: Tech & Gadgets, Home & Living, Student Essentials, Everyday Tools and more.',
};

export default async function CategoriesPage() {
  const categories = categoryService.getAll();
  const products = await productService.getAll();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="border-b border-brand-border pb-6 max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald">
          Aisles of Discovery
        </span>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-charcoal mt-1">
          Browse Categories
        </h1>
        <p className="text-sm text-brand-charcoal/70 mt-2">
          Discover handpicked tools, gadgets, and everyday items organized by where they fit into your life.
        </p>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((cat) => {
          const categoryProducts = products.filter(p => p.categorySlug === cat.slug);

          return (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="group flex flex-col rounded-3xl bg-brand-white border border-brand-border overflow-hidden shadow-subtle hover:shadow-cardHover transition-all"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-brand-softgrey">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/80 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 text-brand-white">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-sage block mb-0.5">
                    {categoryProducts.length} verified products
                  </span>
                  <h2 className="font-display font-bold text-xl leading-tight">
                    {cat.name}
                  </h2>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-brand-emerald mb-2">
                    {cat.tagline}
                  </p>
                  <p className="text-xs text-brand-charcoal/70 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-brand-border flex items-center justify-between text-xs font-bold text-brand-charcoal group-hover:text-brand-emerald transition-colors">
                  <span>Explore Aisle</span>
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

