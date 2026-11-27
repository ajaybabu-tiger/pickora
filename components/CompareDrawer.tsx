'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Scale, ArrowRight } from 'lucide-react';
import { useCompareList, clearCompareList } from '@/lib/store';
import { Product } from '@/data/types';

export function CompareDrawer() {
  const { compareIds } = useCompareList();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (compareIds.length === 0) return;
    let cancelled = false;
    fetch('/api/products', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : { products: [] }))
      .then((data) => {
        if (!cancelled && Array.isArray(data.products)) {
          setProducts(data.products);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [compareIds.length]);

  if (compareIds.length === 0) return null;

  const comparedProducts = products.filter(p => compareIds.includes(p.id));

  return (
    <aside aria-label="Product comparison toolbar" className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[95%] max-w-xl bg-brand-charcoal text-brand-white rounded-2xl shadow-modal px-4 py-3 border border-brand-charcoal/40 flex items-center justify-between animate-fade-in">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-brand-emerald flex items-center justify-center shrink-0">
          <Scale className="w-4 h-4 text-brand-white" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-sage">
              Compare Tray ({compareIds.length}/3)
            </p>
          </div>
          <div className="flex items-center gap-1.5 mt-0.5">
            {comparedProducts.map((p) => (
              <span key={p.id} className="text-xs text-brand-white/80 max-w-[100px] truncate">
                {p.name.split(' ')[0]}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={clearCompareList}
          className="text-xs text-brand-white/60 hover:text-brand-white px-2 py-1 rounded transition-colors"
          title="Clear all"
        >
          Clear
        </button>

        <Link
          href="/compare"
          className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-xl bg-brand-emerald text-brand-white hover:bg-brand-emeraldLight transition-colors"
        >
          <span>Compare Now</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </aside>
  );
}
