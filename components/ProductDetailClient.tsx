'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Bookmark,
  Scale,
  ExternalLink,
  ShieldCheck,
  Check,
  AlertTriangle,
  ArrowLeft,
  Share2,
  Calendar,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { Product } from '@/data/types';
import { formatINR, formatDate } from '@/lib/utils';
import {
  toggleSavedFind,
  useSavedFinds,
  toggleCompareItem,
  useCompareList,
  recordRecentlyViewed,
} from '@/lib/store';
import { ProductCard } from '@/components/ProductCard';
import { AdSenseSlot } from '@/components/AdSenseSlot';

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
  alternatives: Product[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
  alternatives,
}: ProductDetailClientProps) {
  const galleryImages = Array.from(
    new Set([product.thumbnail, ...(product.images || [])].filter(Boolean))
  );
  const [selectedImage, setSelectedImage] = useState(galleryImages[0] || product.thumbnail);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const { savedIds } = useSavedFinds();
  const { compareIds } = useCompareList();

  const isSaved = savedIds.includes(product.id);
  const isCompared = compareIds.includes(product.id);

  // Record this product in recently viewed on mount
  useEffect(() => {
    recordRecentlyViewed(product.id);
  }, [product.id]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleSaveToggle = () => {
    const added = toggleSavedFind(product.id);
    showToast(added ? 'Saved to your finds' : 'Removed from saved finds');
  };

  const handleCompareToggle = () => {
    const res = toggleCompareItem(product.id);
    if (res.error) {
      showToast(res.error);
    } else {
      showToast(res.added ? 'Added to comparison list' : 'Removed from comparison');
    }
  };

  const handleShare = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Link copied to clipboard!');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 px-4 py-2.5 rounded-xl bg-brand-charcoal text-brand-white text-xs font-semibold shadow-modal flex items-center gap-2 animate-fade-in">
          <Sparkles className="w-4 h-4 text-brand-emerald" />
          {toastMessage}
        </div>
      )}

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center text-xs text-brand-charcoal/60 gap-2">
        <Link href="/finds" className="hover:text-brand-charcoal flex items-center gap-1">
          <ArrowLeft className="w-3.5 h-3.5" /> All Finds
        </Link>
        <span>/</span>
        <Link href={`/categories/${product.categorySlug}`} className="hover:text-brand-charcoal">
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-brand-charcoal font-medium line-clamp-1 max-w-[200px]">
          {product.name}
        </span>
      </nav>

      {/* Main Product Showcase Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Product Image Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-brand-white border border-brand-border shadow-card">
            <img
              src={selectedImage}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-300"
            />
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              {product.editorsPick && (
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-charcoal text-brand-white shadow-subtle">
                  Editor’s Pick
                </span>
              )}
              {(product.under999 || product.price <= 99) && (
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-emerald text-brand-white shadow-subtle">
                  Under ₹99
                </span>
              )}
            </div>
          </div>

          {/* Thumbnails list */}
          {galleryImages.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    selectedImage === img
                      ? 'border-brand-emerald shadow-subtle'
                      : 'border-brand-border/60 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Buy Box & Overview */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-brand-charcoal/60">
              <span className="px-2.5 py-1 rounded-md bg-brand-sage font-semibold text-brand-charcoal">
                {product.store}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-brand-charcoal/40" />
                Price Verified {formatDate(product.lastVerifiedDate)}
              </span>
            </div>

            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-charcoal leading-tight">
              {product.name}
            </h1>

            <p className="text-sm text-brand-charcoal/70 leading-relaxed font-medium">
              {product.tagline}
            </p>

            {/* Price Row */}
            <div className="p-4 rounded-2xl bg-brand-white border border-brand-border">
              <div className="flex items-baseline gap-3">
                <span className="font-display font-extrabold text-3xl text-brand-charcoal">
                  {formatINR(product.price)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-sm line-through text-brand-charcoal/40">
                    {formatINR(product.originalPrice)}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-brand-charcoal/50 mt-1">
                Verified Indian retail price. Prices & availability subject to merchant updates.
              </p>
            </div>

            {/* CTAs */}
            <div className="space-y-2.5 pt-2">
              <a
                href={product.affiliateUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-brand-emerald text-brand-white font-bold text-sm hover:bg-brand-emeraldDark transition-colors shadow-card"
              >
                <span>Buy Now on {product.store}</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={handleSaveToggle}
                  className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                    isSaved
                      ? 'bg-brand-emerald text-brand-white border-brand-emerald'
                      : 'bg-brand-white border-brand-border text-brand-charcoal hover:bg-brand-softgrey'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                  <span>{isSaved ? 'Saved' : 'Save'}</span>
                </button>

                <button
                  onClick={handleCompareToggle}
                  className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                    isCompared
                      ? 'bg-brand-charcoal text-brand-white border-brand-charcoal'
                      : 'bg-brand-white border-brand-border text-brand-charcoal hover:bg-brand-softgrey'
                  }`}
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>{isCompared ? 'Comparing' : 'Compare'}</span>
                </button>

                <button
                  onClick={handleShare}
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold bg-brand-white border border-brand-border text-brand-charcoal hover:bg-brand-softgrey transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </button>
              </div>
            </div>
          </div>

          {/* Affiliate Disclosure Mini */}
          <div className="p-3.5 rounded-xl bg-brand-offwhite border border-brand-border text-[11px] text-brand-charcoal/60 leading-relaxed">
            <strong className="text-brand-charcoal/80">Transparency Note:</strong> As an independent publication, SHREORA earns a small referral commission if you complete a purchase through our links. This does not affect our editorial assessment or price verification.
          </div>
        </div>
      </div>

      {/* Editorial Review & Detailed Analysis Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8 border-t border-brand-border">
        {/* Left: Deep Review & Pros/Cons */}
        <div className="lg:col-span-8 space-y-10">
          {/* Why We Selected This (Editorial) */}
          <section className="bg-brand-white p-6 sm:p-8 rounded-3xl border border-brand-border shadow-subtle space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-emerald">
              <Sparkles className="w-4 h-4" />
              <span>Editorial Evaluation</span>
            </div>
            <h2 className="font-display font-bold text-2xl text-brand-charcoal">
              Why We Selected This Product
            </h2>
            <div className="text-sm text-brand-charcoal/80 leading-relaxed space-y-3">
              <p>{product.description}</p>
              {product.editorialReview && product.editorialReview.trim() && (
                <div className="p-4 rounded-2xl bg-brand-sage/40 border border-brand-sage/60 font-serif italic text-brand-charcoal text-sm leading-relaxed">
                  &ldquo;{product.editorialReview}&rdquo;
                </div>
              )}
            </div>
          </section>

          {/* Genuine Pros & Cons */}
          {(product.pros.length > 0 || product.cons.length > 0) && (
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {product.pros.length > 0 && (
                <div className="bg-brand-white p-6 rounded-3xl border border-brand-border shadow-subtle space-y-4">
                  <h3 className="font-display font-bold text-base text-brand-charcoal flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-brand-emerald/10 text-brand-emerald flex items-center justify-center text-xs">
                      ✓
                    </span>
                    Genuine Advantages
                  </h3>
                  <ul className="space-y-2.5 text-xs text-brand-charcoal/80">
                    {product.pros.map((pro, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {product.cons.length > 0 && (
                <div className="bg-brand-white p-6 rounded-3xl border border-brand-border shadow-subtle space-y-4">
                  <h3 className="font-display font-bold text-base text-brand-charcoal flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center text-xs">
                      !
                    </span>
                    Trade-offs & Considerations
                  </h3>
                  <ul className="space-y-2.5 text-xs text-brand-charcoal/80">
                    {product.cons.map((con, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* Suitable Use Cases */}
          {product.bestFor.length > 0 && (
            <section className="bg-brand-white p-6 sm:p-8 rounded-3xl border border-brand-border shadow-subtle space-y-4">
              <h3 className="font-display font-bold text-xl text-brand-charcoal">
                Who This Is Best For
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {product.bestFor.map((useCase, i) => (
                  <div key={i} className="p-3.5 rounded-2xl bg-brand-offwhite border border-brand-border text-xs text-brand-charcoal font-medium">
                    {useCase}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right: Technical Specifications */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-brand-white p-6 rounded-3xl border border-brand-border shadow-subtle space-y-4">
            <h3 className="font-display font-bold text-lg text-brand-charcoal">
              Specifications
            </h3>
            <dl className="divide-y divide-brand-border text-xs">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="py-2.5 flex justify-between gap-4">
                  <dt className="text-brand-charcoal/60 font-medium">{key}</dt>
                  <dd className="text-brand-charcoal font-semibold text-right">{value}</dd>
                </div>
              ))}
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-brand-charcoal/60 font-medium">Store</dt>
                <dd className="text-brand-charcoal font-semibold text-right">{product.store}</dd>
              </div>
              {product.rating !== undefined && (
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-brand-charcoal/60 font-medium">Rating</dt>
                  <dd className="text-brand-charcoal font-semibold text-right">
                    {product.rating.toFixed(1)} / 5
                    {product.ratingCount ? ` (${product.ratingCount.toLocaleString('en-IN')})` : ''}
                  </dd>
                </div>
              )}
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-brand-charcoal/60 font-medium">Last Price Check</dt>
                <dd className="text-brand-charcoal font-semibold text-right">{formatDate(product.lastVerifiedDate)}</dd>
              </div>
            </dl>
          </div>

          <AdSenseSlot slotId="pdp-sidebar-1" format="rectangle" />
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="pt-8 border-t border-brand-border space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-2xl text-brand-charcoal">
              Related Discoveries
            </h3>
            <Link
              href={`/categories/${product.categorySlug}`}
              className="text-xs font-bold text-brand-charcoal hover:text-brand-emerald"
            >
              More in {product.category} →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Similar Alternatives */}
      {alternatives.length > 0 && (
        <section className="pt-8 border-t border-brand-border space-y-6">
          <h3 className="font-display font-bold text-2xl text-brand-charcoal">
            Similar Alternatives
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {alternatives.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

