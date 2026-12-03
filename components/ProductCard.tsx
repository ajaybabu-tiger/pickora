'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Bookmark, Scale, ExternalLink, Sparkles, Star } from 'lucide-react';
import { Product } from '@/data/types';
import { formatINR, formatDate } from '@/lib/utils';
import { toggleSavedFind, useSavedFinds, toggleCompareItem, useCompareList } from '@/lib/store';

interface ProductCardProps {
  product: Product;
  layout?: 'standard' | 'editorial' | 'compact';
}

export function ProductCard({ product }: ProductCardProps) {
  const { savedIds } = useSavedFinds();
  const { compareIds } = useCompareList();
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const isSaved = savedIds.includes(product.id);
  const isCompared = compareIds.includes(product.id);

  const handleSaveToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleSavedFind(product.id);
    showToast(added ? 'Saved to your wishlist' : 'Removed from wishlist');
  };

  const handleCompareToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const res = toggleCompareItem(product.id);
    if (res.error) {
      showToast(res.error);
    } else {
      showToast(res.added ? 'Added to comparison list' : 'Removed from comparison');
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2400);
  };

  const hasValidDiscount =
    typeof product.originalPrice === 'number' &&
    product.originalPrice > product.price &&
    product.price > 0;

  const discountPercent = hasValidDiscount
    ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
    : 0;

  const hasRating = typeof product.rating === 'number' && product.rating > 0;

  return (
    <article className="group relative flex flex-col bg-white rounded-2xl border border-brand-border overflow-hidden shadow-subtle transition-all duration-300 hover:-translate-y-1 hover:shadow-cardHover hover:border-brand-softLavender">
      {/* Action Toast */}
      {toastMessage && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-30 px-3 py-1.5 rounded-full bg-brand-plum text-white text-xs font-semibold shadow-modal flex items-center gap-1.5 animate-fade-in pointer-events-none whitespace-nowrap">
          <Sparkles className="w-3.5 h-3.5 text-brand-softLavender" />
          {toastMessage}
        </div>
      )}

      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-canvas">
        <Link href={`/finds/${product.slug}`} className="block w-full h-full">
          <img
            src={product.thumbnail}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        {/* Data-Driven Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10 pointer-events-none">
          {product.editorsPick && (
            <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full bg-brand-plum text-white shadow-subtle">
              Editor&apos;s Pick
            </span>
          )}
          {product.trending && (
            <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full bg-brand-lavender text-brand-plum border border-brand-softLavender/60 shadow-subtle">
              Trending
            </span>
          )}
          {product.newArrival && !product.editorsPick && (
            <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full bg-brand-blush text-brand-plum border border-brand-border shadow-subtle">
              New Arrival
            </span>
          )}
        </div>

        {/* Action Buttons (Wishlist & Compare) */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
          <button
            onClick={handleCompareToggle}
            className={`p-2 rounded-full backdrop-blur-md transition-all shadow-subtle ${
              isCompared
                ? 'bg-brand-plum text-white ring-2 ring-brand-softLavender'
                : 'bg-white/90 text-brand-plum hover:bg-white hover:text-brand-purple'
            }`}
            title={isCompared ? 'Remove from compare' : 'Add to compare'}
            aria-label="Toggle compare"
          >
            <Scale className="w-4 h-4" />
          </button>

          <button
            onClick={handleSaveToggle}
            className={`p-2 rounded-full backdrop-blur-md transition-all shadow-subtle ${
              isSaved
                ? 'bg-brand-purple text-white'
                : 'bg-white/90 text-brand-plum hover:bg-white hover:text-brand-purple'
            }`}
            title={isSaved ? 'Remove from saved' : 'Save to wishlist'}
            aria-label="Save to wishlist"
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Store Badge & Calculated Discount */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 z-10 pointer-events-none">
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-brand-plum border border-brand-border shadow-subtle">
            {product.store}
          </span>

          {hasValidDiscount && discountPercent > 0 && (
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-brand-blush text-brand-plum border border-brand-softLavender/50 shadow-subtle">
              {discountPercent}% OFF
            </span>
          )}
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-col flex-1 p-5 justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs mb-2">
            <Link
              href={`/categories/${product.categorySlug}`}
              className="text-brand-purple hover:text-brand-purpleHover transition-colors font-semibold truncate"
            >
              {product.category}
            </Link>

            {hasRating ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-plum shrink-0">
                <Star className="w-3.5 h-3.5 text-brand-purple fill-brand-purple" />
                <span>{product.rating!.toFixed(1)}</span>
                {typeof product.ratingCount === 'number' && product.ratingCount > 0 && (
                  <span className="text-brand-muted font-normal">
                    ({product.ratingCount.toLocaleString('en-IN')})
                  </span>
                )}
              </span>
            ) : (
              <span className="text-[11px] text-brand-muted shrink-0">
                {formatDate(product.lastVerifiedDate)}
              </span>
            )}
          </div>

          <Link
            href={`/finds/${product.slug}`}
            className="block group-hover:text-brand-purple transition-colors"
          >
            <h3 className="font-display font-bold text-base leading-snug text-brand-plum line-clamp-2">
              {product.name}
            </h3>
          </Link>

          {product.tagline && (
            <p className="mt-1.5 text-xs leading-relaxed text-brand-muted line-clamp-2">
              {product.tagline}
            </p>
          )}
        </div>

        {/* Pricing & CTAs */}
        <div className="pt-4 mt-4 border-t border-brand-border flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-display font-extrabold text-lg text-brand-plum">
                {formatINR(product.price)}
              </span>
              {hasValidDiscount && (
                <span className="text-xs line-through text-brand-muted/70">
                  {formatINR(product.originalPrice!)}
                </span>
              )}
            </div>
            <span className="text-[10px] text-brand-muted block">
              Verified {formatDate(product.lastVerifiedDate)}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <Link
              href={`/finds/${product.slug}`}
              className="text-xs font-semibold px-3 py-2 rounded-xl bg-brand-canvas border border-brand-border text-brand-plum hover:bg-brand-lavender/50 transition-colors"
            >
              Details
            </Link>

            <a
              href={product.affiliateUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl bg-brand-purple text-white hover:bg-brand-purpleHover transition-colors shadow-subtle"
            >
              <span>View Deal</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
