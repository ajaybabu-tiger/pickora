import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Sparkles, Tag, ShieldCheck } from 'lucide-react';
import { collectionService, productService } from '@/lib/supabase';
import { ProductCard } from '@/components/ProductCard';
import { AdSenseSlot } from '@/components/AdSenseSlot';

interface CollectionPageProps {
  params: { slug: string };
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: CollectionPageProps) {
  const collection = collectionService.getBySlug(params.slug);
  if (!collection) return { title: 'Collection Not Found — PICKORA' };

  return {
    title: `${collection.name} — PICKORA`,
    description: collection.description,
  };
}

export default async function CollectionDetailPage({ params }: CollectionPageProps) {
  const collection = collectionService.getBySlug(params.slug);
  if (!collection) notFound();

  const allProducts = await productService.getAll();
  const matchedProducts = collection.slug === 'under-999'
    ? allProducts.filter(p => p.under999 || p.price <= 999)
    : allProducts.filter(p => collection.productIds.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <div>
        <Link
          href="/finds"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-charcoal/60 hover:text-brand-charcoal transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to all finds
        </Link>
      </div>

      {/* Collection Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-brand-charcoal text-brand-white p-8 sm:p-12 border border-brand-charcoal">
        <div className="absolute inset-0 opacity-25 pointer-events-none">
          <img
            src={collection.bannerImage}
            alt={collection.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative max-w-2xl space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-emerald text-brand-white">
            <Sparkles className="w-3.5 h-3.5" />
            Curated Collection
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-brand-white">
            {collection.name}
          </h1>
          <p className="text-base text-brand-sage font-medium">
            {collection.headline}
          </p>
          <p className="text-sm text-brand-white/80 leading-relaxed pt-1">
            {collection.description}
          </p>
        </div>
      </div>

      {/* Grid of Collection Products */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-brand-border pb-4">
          <h2 className="font-display font-bold text-xl text-brand-charcoal">
            {matchedProducts.length} Items in this Collection
          </h2>
          <span className="text-xs text-brand-charcoal/60 inline-flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald" /> Verified Pricing
          </span>
        </div>

        {matchedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {matchedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-brand-white rounded-3xl border border-brand-border p-8">
            <p className="font-display font-bold text-lg text-brand-charcoal">
              No published products in this collection yet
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

      <AdSenseSlot slotId="collection-bottom-1" format="horizontal" />
    </div>
  );
}

