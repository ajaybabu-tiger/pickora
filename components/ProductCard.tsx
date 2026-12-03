'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Bookmark, Scale, ExternalLink, Check, Sparkles } from 'lucide-react';
import { Product } from '@/data/types';
import { formatINR, formatDate } from '@/lib/utils';
import { toggleSavedFind, useSavedFinds, toggleCompareItem, useCompareList } from '@/lib/store';

interface ProductCardProps {
  product: Product;
  layout?: 'standard' | 'editorial' | 'compact';
}

export function ProductCard({ product, layout = 'standard' }: ProductCardProps) {
  const { savedIds } = useSavedFinds();
  const { compareIds } = useCompareList();
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const isSaved = savedIds.includes(product.id);
  const isCompared = compareIds.includes(product.id);

  const handleSaveToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleSavedFind(product.id);
    showToast(added ? 'Saved to your finds' : 'Removed from saved finds');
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

  const storeColor = {
    'Amazon India': 'bg-amber-100 text-amber-900 border-amber-200',
    'Flipkart': 'bg-blue-100 text-blue-900 border-blue-200',
    'Myntra': 'bg-pink-100 text-pink-900 border-pink-200',
    'Tata CLiQ': 'bg-red-100 text-red-900 border-red-200',
    'Official Store': 'bg-purple-100 text-purple-900 border-purple-200',
    'Other': 'bg-gray-100 text-gray-800 border-gray-200',
  }[product.store] || 'bg-gray-100 text-gray-800 border-gray-200';

  return (
    <article className="group relative flex flex-col bg-brand-white rounded-2xl border border-brand-border overflow-hidden transition-all duration-300 hover:shadow-cardHover hover:border-brand-charcoal/20">
      {/* Toast Notification for Card Actions */}
      {toastMessage && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-30 px-3 py-1.5 rounded-full bg-brand-charcoal text-brand-white text-xs font-semibold shadow-modal flex items-center gap-1.5 animate-fade-in pointer-events-none whitespace-nowrap">
          <Sparkles className="w-3.5 h-3.5 text-brand-emerald" />
          {toastMessage}
        </div>
      )}

      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-softgrey">
        <Link href={`/finds/${product.slug}`} className="block w-full h-full">
          <img
            src={product.thumbnail}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10 pointer-events-none">
          {product.editorsPick && (
            <span className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-full bg-brand-charcoal text-brand-white shadow-subtle">
              Editor’s Pick
            </span>
          )}
          {(product.under999 || product.price <= 99) && (
            <span className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-full bg-brand-emerald text-brand-white shadow-subtle">
              Under ₹99
            </span>
          )}
        </div>

        {/* Action Buttons (Wishlist & Compare) */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
          <button
            onClick={handleCompareToggle}
            className={`p-2 rounded-full backdrop-blur-md transition-all shadow-subtle ${
              isCompared
                ? 'bg-brand-charcoal text-brand-white ring-2 ring-brand-emerald'
                : 'bg-brand-white/90 text-brand-charcoal hover:bg-brand-white hover:text-brand-emerald'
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
                ? 'bg-brand-emerald text-brand-white'
                : 'bg-brand-white/90 text-brand-charcoal hover:bg-brand-white hover:text-brand-emerald'
            }`}
            title={isSaved ? 'Remove from saved' : 'Save to wishlist'}
            aria-label="Save to wishlist"
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Store Identifier Badge */}
        <div className="absolute bottom-3 left-3 z-10">
          <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${storeColor}`}>
            {product.store}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-col flex-1 p-5 justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-brand-charcoal/60 mb-1.5">
            <Link
              href={`/categories/${product.categorySlug}`}
              className="hover:text-brand-emerald transition-colors font-medium"
            >
              {product.category}
            </Link>
            <span className="text-[11px]">
              Verified {formatDate(product.lastVerifiedDate)}
            </span>
          </div>

          <Link href={`/finds/${product.slug}`} className="block group-hover:text-brand-emerald transition-colors">
            <h3 className="font-display font-bold text-base leading-snug text-brand-charcoal line-clamp-2">
              {product.name}
            </h3>
          </Link>

          <p className="mt-2 text-xs leading-relaxed text-brand-charcoal/70 line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Pricing and CTAs */}
        <div className="pt-4 mt-4 border-t border-brand-border flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-display font-extrabold text-lg text-brand-charcoal">
                {formatINR(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xs line-through text-brand-charcoal/40">
                  {formatINR(product.originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[10px] text-brand-charcoal/50 block">
              Inclusive of taxes
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`/finds/${product.slug}`}
              className="text-xs font-semibold px-3 py-2 rounded-xl bg-brand-softgrey text-brand-charcoal hover:bg-brand-sage/80 transition-colors"
            >
              Details
            </Link>

            <a
              href={product.affiliateUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-brand-emerald text-brand-white hover:bg-brand-emeraldDark transition-colors shadow-subtle"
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

