import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Sparkles, ShieldCheck } from 'lucide-react';
import { categoryService, productService } from '@/lib/supabase';
import { ProductCard } from '@/components/ProductCard';
import { AdSenseSlot } from '@/components/AdSenseSlot';

interface CategoryPageProps {
  params: { slug: string };
}

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const fetchCache = 'force-no-store';

export async function generateMetadata({ params }: CategoryPageProps) {
  const category = categoryService.getBySlug(params.slug);
  if (!category) return { title: 'Category Not Found — SHREORA' };

  return {
    title: `${category.name} — SHREORA`,
    description: category.description,
  };
}

export default async function CategoryDetailPage({ params }: CategoryPageProps) {
  const category = categoryService.getBySlug(params.slug);
  if (!category) notFound();

  const allProducts = await productService.getAll();
  const categoryProducts = allProducts.filter((p) => p.categorySlug === category.slug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <div>
        <Link
          href="/categories"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-muted hover:text-brand-purple transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to all categories
        </Link>
      </div>

      {/* Category Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-brand-lavender via-white to-brand-blush p-8 sm:p-12 border border-brand-border shadow-card">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white text-brand-purple border border-brand-softLavender">
              <Sparkles className="w-3.5 h-3.5" />
              Curated Category
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-brand-plum">
              {category.name}
            </h1>
            <p className="text-base text-brand-purple font-semibold">
              {category.tagline}
            </p>
            <p className="text-sm text-brand-muted leading-relaxed pt-1 max-w-xl">
              {category.description}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-brand-border shadow-subtle bg-white">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-brand-border pb-4">
          <h2 className="font-display font-bold text-xl text-brand-plum">
            {categoryProducts.length} {categoryProducts.length === 1 ? 'Product' : 'Products'}
          </h2>
          <span className="text-xs text-brand-muted inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-purple" /> Verified INR Pricing
          </span>
        </div>

        {categoryProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-3xl border border-brand-border p-8 shadow-subtle">
            <p className="font-display font-bold text-lg text-brand-plum">
              New discoveries coming soon to {category.name}
            </p>
            <p className="text-xs text-brand-muted mt-1">
              We are curating worthwhile additions for this category.
            </p>
            <Link
              href="/finds"
              className="inline-block mt-4 text-xs font-semibold px-5 py-2.5 rounded-full bg-brand-purple text-white hover:bg-brand-purpleHover transition-colors"
            >
              Browse All Discoveries
            </Link>
          </div>
        )}
      </div>

      <AdSenseSlot slotId="category-bottom-1" format="horizontal" />
    </div>
  );
}
