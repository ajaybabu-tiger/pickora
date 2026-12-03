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
  const categoryProducts = allProducts.filter(p => p.categorySlug === category.slug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Back link */}
      <div>
        <Link
          href="/categories"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-charcoal/60 hover:text-brand-charcoal transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to all categories
        </Link>
      </div>

      {/* Category Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-brand-charcoal text-brand-white p-8 sm:p-12 border border-brand-charcoal">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-2xl space-y-3">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-emerald/20 text-brand-sage">
            <Sparkles className="w-3 h-3 text-brand-emerald" />
            Curated Aisle
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-brand-white">
            {category.name}
          </h1>
          <p className="text-base text-brand-sage font-medium">
            {category.tagline}
          </p>
          <p className="text-sm text-brand-white/70 leading-relaxed pt-1">
            {category.description}
          </p>
        </div>
      </div>

      {/* Products Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-brand-border pb-4">
          <h2 className="font-display font-bold text-xl text-brand-charcoal">
            {categoryProducts.length} Verified Discoveries
          </h2>
          <span className="text-xs text-brand-charcoal/60 inline-flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald" /> Real INR Prices
          </span>
        </div>

        {categoryProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-brand-white rounded-3xl border border-brand-border p-8">
            <p className="font-display font-bold text-lg text-brand-charcoal">
              New discoveries coming soon to this aisle
            </p>
            <p className="text-xs text-brand-charcoal/60 mt-1">
              Our team is currently vetting and testing products for {category.name}.
            </p>
            <Link
              href="/finds"
              className="inline-block mt-4 text-xs font-semibold px-4 py-2 rounded-full bg-brand-charcoal text-brand-white hover:bg-brand-emerald transition-colors"
            >
              Browse All Finds
            </Link>
          </div>
        )}
      </div>

      <AdSenseSlot slotId="category-bottom-1" format="horizontal" />
    </div>
  );
}

