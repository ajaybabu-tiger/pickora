'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Bookmark, Trash2, ArrowRight } from 'lucide-react';
import { useSavedFinds } from '@/lib/store';
import { Product } from '@/data/types';
import { ProductCard } from '@/components/ProductCard';

export default function SavedFindsPage() {
  const { savedIds, isLoaded } = useSavedFinds();
  const [products, setProducts] = useState<Product[]>([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/products?t=${Date.now()}`, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : { products: [] }))
      .then((data) => {
        if (!cancelled && Array.isArray(data.products)) {
          setProducts(data.products);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setFetching(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const savedProducts = products.filter(p => savedIds.includes(p.id));

  const handleClear = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('useful_finds_wishlist');
      window.dispatchEvent(new Event('useful_finds_wishlist_change'));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-brand-border pb-6 gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald flex items-center gap-1.5">
            <Bookmark className="w-4 h-4" />
            Your Private Wishlist
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-charcoal mt-1">
            Saved Finds
          </h1>
          <p className="text-sm text-brand-charcoal/70 mt-1">
            Products you have saved for later. Stored securely on your device without needing an account.
          </p>
        </div>

        {savedProducts.length > 0 && (
          <button
            onClick={handleClear}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-full bg-brand-white border border-brand-border text-brand-charcoal hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" /> Clear All Saved
          </button>
        )}
      </div>

      {!isLoaded || fetching ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(n => (
            <div key={n} className="h-72 rounded-2xl bg-brand-softgrey animate-pulse" />
          ))}
        </div>
      ) : savedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-brand-white rounded-3xl border border-brand-border p-8 max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-brand-sage/60 text-brand-emerald flex items-center justify-center mx-auto mb-4">
            <Bookmark className="w-8 h-8" />
          </div>
          <h2 className="font-display font-bold text-2xl text-brand-charcoal">
            No saved finds yet
          </h2>
          <p className="text-sm text-brand-charcoal/70 mt-2 leading-relaxed">
            Whenever you encounter an interesting product, click the bookmark icon on any card to save it here for later.
          </p>
          <Link
            href="/finds"
            className="inline-flex items-center gap-1.5 mt-6 px-6 py-3 rounded-full bg-brand-charcoal text-brand-white text-xs font-semibold hover:bg-brand-emerald transition-colors"
          >
            <span>Explore All Discoveries</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
