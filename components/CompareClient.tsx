'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Scale,
  X,
  ExternalLink,
  Plus,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { Product } from '@/data/types';
import { formatINR, formatDate } from '@/lib/utils';
import { useCompareList, toggleCompareItem, clearCompareList } from '@/lib/store';

export function CompareClient({ allProducts }: { allProducts: Product[] }) {
  const { compareIds } = useCompareList();
  const [selectorOpen, setSelectorOpen] = useState(false);
  const [searchFilter, setSearchFilter] = useState('');

  const comparedProducts = allProducts.filter(p => compareIds.includes(p.id));

  // Build a union of all spec keys present in compared products
  const allSpecKeys = Array.from(
    new Set(comparedProducts.flatMap(p => Object.keys(p.specs || {})))
  );

  const handleRemove = (id: string) => {
    toggleCompareItem(id);
  };

  const handleAdd = (id: string) => {
    toggleCompareItem(id);
    setSelectorOpen(false);
  };

  const availableToAdd = allProducts.filter(
    p => !compareIds.includes(p.id) &&
      (searchFilter ? p.name.toLowerCase().includes(searchFilter.toLowerCase()) : true)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-brand-border pb-6 gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald flex items-center gap-1.5">
            <Scale className="w-4 h-4" />
            Decision Engine
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-charcoal mt-1">
            Compare Finds
          </h1>
          <p className="text-sm text-brand-charcoal/70 mt-1">
            Side-by-side analysis of verified specs, real pricing, and tested trade-offs. Max 3 products.
          </p>
        </div>

        {comparedProducts.length > 0 && (
          <div className="flex items-center gap-3">
            {comparedProducts.length < 3 && (
              <button
                onClick={() => setSelectorOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-full bg-brand-emerald text-brand-white hover:bg-brand-emeraldDark transition-colors"
              >
                <Plus className="w-4 h-4" /> Add Product ({comparedProducts.length}/3)
              </button>
            )}
            <button
              onClick={clearCompareList}
              className="text-xs font-semibold px-4 py-2.5 rounded-full bg-brand-white border border-brand-border text-brand-charcoal hover:bg-brand-softgrey transition-colors"
            >
              Clear All
            </button>
          </div>
        )}
      </div>

      {/* Main Comparison Matrix or Empty State */}
      {comparedProducts.length === 0 ? (
        <div className="text-center py-20 bg-brand-white rounded-3xl border border-brand-border p-8 max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-full bg-brand-sage/60 text-brand-emerald flex items-center justify-center mx-auto mb-4">
            <Scale className="w-8 h-8" />
          </div>
          <h2 className="font-display font-bold text-2xl text-brand-charcoal">
            Your comparison matrix is empty
          </h2>
          <p className="text-sm text-brand-charcoal/70 mt-2 leading-relaxed">
            Select up to 3 products across our catalog by tapping the scale icon on any product card or detail page.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/finds"
              className="px-6 py-3 rounded-full bg-brand-charcoal text-brand-white text-xs font-semibold hover:bg-brand-emerald transition-colors"
            >
              Browse Products
            </Link>
            <button
              onClick={() => setSelectorOpen(true)}
              className="px-6 py-3 rounded-full bg-brand-sage text-brand-charcoal text-xs font-semibold hover:bg-brand-sage/80 transition-colors"
            >
              Choose from Quick List
            </button>
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto pb-6">
          <div className="min-w-[700px] bg-brand-white rounded-3xl border border-brand-border shadow-card overflow-hidden">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-brand-border bg-brand-offwhite/50">
                  <th className="p-5 w-44 font-display font-bold text-sm text-brand-charcoal">
                    Product
                  </th>
                  {comparedProducts.map((p) => (
                    <th key={p.id} className="p-5 align-top relative w-72">
                      <button
                        onClick={() => handleRemove(p.id)}
                        className="absolute top-4 right-4 p-1.5 rounded-full bg-brand-softgrey hover:bg-rose-100 hover:text-rose-600 transition-colors"
                        title="Remove"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>

                      <div className="pr-8 space-y-3">
                        <img
                          src={p.thumbnail}
                          alt={p.name}
                          className="w-full h-36 object-cover rounded-2xl bg-brand-softgrey"
                        />
                        <Link href={`/finds/${p.slug}`} className="hover:text-brand-emerald transition-colors block">
                          <h3 className="font-display font-bold text-sm text-brand-charcoal line-clamp-2">
                            {p.name}
                          </h3>
                        </Link>
                        <div className="flex items-baseline gap-2">
                          <span className="font-display font-extrabold text-lg text-brand-charcoal">
                            {formatINR(p.price)}
                          </span>
                          {p.originalPrice && (
                            <span className="text-xs line-through text-brand-charcoal/40">
                              {formatINR(p.originalPrice)}
                            </span>
                          )}
                        </div>
                        <a
                          href={p.affiliateUrl}
                          target="_blank"
                          rel="noopener noreferrer sponsored"
                          className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl bg-brand-emerald text-brand-white font-bold hover:bg-brand-emeraldDark transition-colors"
                        >
                          <span>View on {p.store}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-brand-border">
                {/* Store Platform */}
                <tr>
                  <td className="p-5 font-bold text-brand-charcoal/80 bg-brand-offwhite/30">Store Platform</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-5 font-semibold text-brand-charcoal">
                      {p.store}
                    </td>
                  ))}
                </tr>

                {/* Category */}
                <tr>
                  <td className="p-5 font-bold text-brand-charcoal/80 bg-brand-offwhite/30">Category</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-5 text-brand-charcoal/80">
                      {p.category}
                    </td>
                  ))}
                </tr>

                {/* Verification Date */}
                <tr>
                  <td className="p-5 font-bold text-brand-charcoal/80 bg-brand-offwhite/30">Price Last Verified</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-5 text-brand-charcoal/70">
                      {formatDate(p.lastVerifiedDate)}
                    </td>
                  ))}
                </tr>

                {/* Advantages (Pros) */}
                <tr>
                  <td className="p-5 font-bold text-brand-charcoal/80 bg-brand-offwhite/30">Genuine Advantages</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-5 align-top">
                      <ul className="space-y-2">
                        {p.pros.map((pro, i) => (
                          <li key={i} className="flex items-start gap-1.5 text-brand-charcoal/80">
                            <CheckCircle2 className="w-3.5 h-3.5 text-brand-emerald shrink-0 mt-0.5" />
                            <span>{pro}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>

                {/* Disadvantages (Cons) */}
                <tr>
                  <td className="p-5 font-bold text-brand-charcoal/80 bg-brand-offwhite/30">Trade-offs & Limits</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-5 align-top">
                      <ul className="space-y-2">
                        {p.cons.map((con, i) => (
                          <li key={i} className="flex items-start gap-1.5 text-brand-charcoal/80">
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                            <span>{con}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>

                {/* Best For */}
                <tr>
                  <td className="p-5 font-bold text-brand-charcoal/80 bg-brand-offwhite/30">Best Suited For</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-5 align-top">
                      <div className="flex flex-wrap gap-1.5">
                        {p.bestFor.map((useCase, i) => (
                          <span key={i} className="px-2.5 py-1 rounded-md bg-brand-offwhite border border-brand-border text-[11px] text-brand-charcoal font-medium">
                            {useCase}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Dynamic Specifications */}
                {allSpecKeys.map((key) => (
                  <tr key={key}>
                    <td className="p-5 font-bold text-brand-charcoal/80 bg-brand-offwhite/30">{key}</td>
                    {comparedProducts.map((p) => (
                      <td key={p.id} className="p-5 text-brand-charcoal font-medium">
                        {p.specs[key] || '—'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Quick Add Modal */}
      {selectorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-charcoal/60 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg bg-brand-white rounded-3xl shadow-modal border border-brand-border p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-brand-border">
              <h3 className="font-display font-bold text-lg text-brand-charcoal">
                Select a Product to Compare
              </h3>
              <button onClick={() => setSelectorOpen(false)} className="p-1 rounded-full text-brand-charcoal/60 hover:text-brand-charcoal">
                <X className="w-5 h-5" />
              </button>
            </div>

            <input
              type="text"
              placeholder="Filter by product name..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-brand-offwhite border border-brand-border text-sm focus:outline-none focus:ring-1 focus:ring-brand-emerald"
            />

            <div className="max-h-72 overflow-y-auto space-y-2 pr-1">
              {availableToAdd.map((p) => (
                <div
                  key={p.id}
                  onClick={() => handleAdd(p.id)}
                  className="flex items-center justify-between p-3 rounded-2xl hover:bg-brand-offwhite border border-transparent hover:border-brand-border cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <img src={p.thumbnail} alt={p.name} className="w-12 h-12 object-cover rounded-xl" />
                    <div>
                      <h4 className="text-xs font-bold text-brand-charcoal line-clamp-1">{p.name}</h4>
                      <p className="text-[11px] text-brand-charcoal/60">{p.category} • {formatINR(p.price)}</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-brand-emerald text-brand-white">
                    Add
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

