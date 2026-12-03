'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Bookmark,
  Scale,
  ExternalLink,
  Check,
  AlertTriangle,
  ArrowLeft,
  Share2,
  Calendar,
  Sparkles,
  CheckCircle2,
  Star,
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

  useEffect(() => {
    recordRecentlyViewed(product.id);
  }, [product.id]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleSaveToggle = () => {
    const added = toggleSavedFind(product.id);
    showToast(added ? 'Saved to your wishlist' : 'Removed from wishlist');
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

  const hasDiscount =
    typeof product.originalPrice === 'number' &&
    product.originalPrice > product.price &&
    product.price > 0;
  const discountPercent = hasDiscount
    ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
    : 0;
  const hasRating = typeof product.rating === 'number' && product.rating > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 px-4 py-2.5 rounded-xl bg-brand-plum text-white text-xs font-semibold shadow-modal flex items-center gap-2 animate-fade-in">
          <Sparkles className="w-4 h-4 text-brand-softLavender" />
          {toastMessage}
        </div>
      )}

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center text-xs text-brand-muted gap-2 flex-wrap">
        <Link href="/finds" className="hover:text-brand-purple flex items-center gap-1 font-medium">
          <ArrowLeft className="w-3.5 h-3.5" /> All Discoveries
        </Link>
        <span>/</span>
        <Link href={`/categories/${product.categorySlug}`} className="hover:text-brand-purple font-medium">
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-brand-plum font-semibold line-clamp-1 max-w-[260px]">
          {product.name}
        </span>
      </nav>

      {/* Main Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-white border border-brand-border shadow-card">
            <img
              src={selectedImage}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-300"
            />
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              {product.editorsPick && (
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-plum text-white shadow-subtle">
                  Editor&apos;s Pick
                </span>
              )}
              {product.trending && (
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-lavender text-brand-plum border border-brand-softLavender shadow-subtle">
                  Trending
                </span>
              )}
              {product.newArrival && (
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-blush text-brand-plum border border-brand-border shadow-subtle">
                  New Arrival
                </span>
              )}
            </div>
          </div>

          {galleryImages.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    selectedImage === img
                      ? 'border-brand-purple shadow-subtle'
                      : 'border-brand-border opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Buy Box */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 text-xs text-brand-muted flex-wrap">
              <span className="px-3 py-1 rounded-full bg-brand-lavender font-semibold text-brand-plum">
                {product.store}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-brand-purple" />
                Verified {formatDate(product.lastVerifiedDate)}
              </span>
            </div>

            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-plum leading-tight">
              {product.name}
            </h1>

            {product.tagline && (
              <p className="text-sm text-brand-muted leading-relaxed font-medium">
                {product.tagline}
              </p>
            )}

            {hasRating && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-brand-canvas border border-brand-border text-xs font-semibold text-brand-plum">
                <Star className="w-4 h-4 text-brand-purple fill-brand-purple" />
                <span>{product.rating!.toFixed(1)} / 5</span>
                {typeof product.ratingCount === 'number' && product.ratingCount > 0 && (
                  <span className="text-brand-muted font-normal">
                    ({product.ratingCount.toLocaleString('en-IN')} reviews)
                  </span>
                )}
              </div>
            )}

            {/* Price Card */}
            <div className="p-5 rounded-2xl bg-white border border-brand-border shadow-subtle">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-display font-extrabold text-3xl text-brand-plum">
                  {formatINR(product.price)}
                </span>
                {hasDiscount && (
                  <>
                    <span className="text-sm line-through text-brand-muted/70">
                      {formatINR(product.originalPrice!)}
                    </span>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-brand-blush text-brand-plum">
                      {discountPercent}% OFF
                    </span>
                  </>
                )}
              </div>
              <p className="text-[11px] text-brand-muted mt-1.5">
                Verified retail price on {product.store}. Prices &amp; stock are subject to merchant updates.
              </p>
            </div>

            {/* CTAs */}
            <div className="space-y-2.5 pt-1">
              <a
                href={product.affiliateUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-brand-purple text-white font-bold text-sm hover:bg-brand-purpleHover transition-colors shadow-card"
              >
                <span>View Deal on {product.store}</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={handleSaveToggle}
                  className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                    isSaved
                      ? 'bg-brand-purple text-white border-brand-purple'
                      : 'bg-white border-brand-border text-brand-plum hover:bg-brand-lavender/40'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                  <span>{isSaved ? 'Saved' : 'Save'}</span>
                </button>

                <button
                  onClick={handleCompareToggle}
                  className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                    isCompared
                      ? 'bg-brand-plum text-white border-brand-plum'
                      : 'bg-white border-brand-border text-brand-plum hover:bg-brand-lavender/40'
                  }`}
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>{isCompared ? 'Comparing' : 'Compare'}</span>
                </button>

                <button
                  onClick={handleShare}
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold bg-white border border-brand-border text-brand-plum hover:bg-brand-lavender/40 transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </button>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-brand-lavender/45 border border-brand-softLavender/60 text-[11px] text-brand-plum/85 leading-relaxed">
            <strong>Affiliate Disclosure:</strong> SHREORA may earn a small referral commission when you purchase through links on this page at zero additional cost to you.
          </div>
        </div>
      </div>

      {/* Overview, Editorial Review, Pros/Cons, Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8 border-t border-brand-border">
        <div className="lg:col-span-8 space-y-8">
          <section className="bg-white p-6 sm:p-8 rounded-3xl border border-brand-border shadow-subtle space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-purple">
              <Sparkles className="w-4 h-4" />
              <span>Product Overview</span>
            </div>
            <h2 className="font-display font-bold text-2xl text-brand-plum">
              About This Find
            </h2>
            <div className="text-sm text-brand-plum/85 leading-relaxed space-y-4">
              <p>{product.description}</p>
              {product.editorialReview && product.editorialReview.trim() && (
                <div className="p-5 rounded-2xl bg-brand-lavender/45 border border-brand-softLavender/60 text-brand-plum text-sm leading-relaxed">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-purple mb-1.5">
                    Editorial Note
                  </p>
                  <p>{product.editorialReview}</p>
                </div>
              )}
            </div>

            {product.tags.length > 0 && (
              <div className="pt-3 flex flex-wrap gap-2 border-t border-brand-border">
                {product.tags.map((tag, idx) => (
                  <Link
                    key={idx}
                    href={`/finds?q=${encodeURIComponent(tag)}`}
                    className="px-3 py-1 rounded-full bg-brand-canvas border border-brand-border text-[11px] font-medium text-brand-muted hover:text-brand-purple hover:border-brand-softLavender transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            )}
          </section>

          {(product.pros.length > 0 || product.cons.length > 0) && (
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {product.pros.length > 0 && (
                <div className="bg-white p-6 rounded-3xl border border-brand-border shadow-subtle space-y-4">
                  <h3 className="font-display font-bold text-base text-brand-plum flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-brand-lavender text-brand-purple flex items-center justify-center text-xs">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    Pros
                  </h3>
                  <ul className="space-y-2.5 text-xs text-brand-muted">
                    {product.pros.map((pro, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-brand-purple shrink-0 mt-0.5" />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {product.cons.length > 0 && (
                <div className="bg-white p-6 rounded-3xl border border-brand-border shadow-subtle space-y-4">
                  <h3 className="font-display font-bold text-base text-brand-plum flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-brand-blush text-brand-plum flex items-center justify-center text-xs">
                      !
                    </span>
                    Considerations
                  </h3>
                  <ul className="space-y-2.5 text-xs text-brand-muted">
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

          {product.bestFor.length > 0 && (
            <section className="bg-white p-6 sm:p-8 rounded-3xl border border-brand-border shadow-subtle space-y-4">
              <h3 className="font-display font-bold text-xl text-brand-plum">
                Best For
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {product.bestFor.map((useCase, i) => (
                  <div key={i} className="p-3.5 rounded-2xl bg-brand-blush/40 border border-brand-border text-xs text-brand-plum font-medium">
                    {useCase}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Specifications Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-brand-border shadow-subtle space-y-4">
            <h3 className="font-display font-bold text-lg text-brand-plum">
              Specifications
            </h3>
            <dl className="divide-y divide-brand-border text-xs">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="py-2.5 flex justify-between gap-4">
                  <dt className="text-brand-muted font-medium">{key}</dt>
                  <dd className="text-brand-plum font-semibold text-right">{value}</dd>
                </div>
              ))}
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-brand-muted font-medium">Store</dt>
                <dd className="text-brand-plum font-semibold text-right">{product.store}</dd>
              </div>
              {hasRating && (
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-brand-muted font-medium">Rating</dt>
                  <dd className="text-brand-plum font-semibold text-right">
                    {product.rating!.toFixed(1)} / 5
                    {product.ratingCount ? ` (${product.ratingCount.toLocaleString('en-IN')})` : ''}
                  </dd>
                </div>
              )}
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-brand-muted font-medium">Last Verified</dt>
                <dd className="text-brand-plum font-semibold text-right">{formatDate(product.lastVerifiedDate)}</dd>
              </div>
            </dl>
          </div>

          <AdSenseSlot slotId="pdp-sidebar-1" format="rectangle" />
        </div>
      </div>

      {/* Related & Similar */}
      {relatedProducts.length > 0 && (
        <section className="pt-8 border-t border-brand-border space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-2xl text-brand-plum">
              Related Discoveries
            </h3>
            <Link
              href={`/categories/${product.categorySlug}`}
              className="text-xs font-bold text-brand-purple hover:text-brand-purpleHover"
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

      {alternatives.length > 0 && (
        <section className="pt-8 border-t border-brand-border space-y-6">
          <h3 className="font-display font-bold text-2xl text-brand-plum">
            More to Explore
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
