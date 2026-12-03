'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, SlidersHorizontal, ArrowUpDown, X, Sparkles, LayoutGrid, ListFilter } from 'lucide-react';
import { Product, Category } from '@/data/types';
import { ProductCard } from '@/components/ProductCard';
import { AdSenseSlot } from '@/components/AdSenseSlot';

interface FindsCatalogClientProps {
  products: Product[];
  categories: Category[];
  initialCategory?: string;
  initialFilter?: string;
  initialQuery?: string;
}

export function FindsCatalogClient({
  products,
  categories,
  initialCategory,
  initialFilter,
  initialQuery,
}: FindsCatalogClientProps) {
  const [searchQuery, setSearchQuery] = useState(initialQuery || '');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'all');
  const [selectedStore, setSelectedStore] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'newest'>('featured');
  const [onlyUnder99, setOnlyUnder99] = useState<boolean>(
    initialFilter === 'under99' || initialFilter === 'under999'
  );
  const [onlyTrending, setOnlyTrending] = useState<boolean>(initialFilter === 'trending');
  const [onlyFeatured, setOnlyFeatured] = useState<boolean>(initialFilter === 'featured');
  const [onlyEditorsPick, setOnlyEditorsPick] = useState<boolean>(initialFilter === 'editors-pick');
  const [onlyNewArrivals, setOnlyNewArrivals] = useState<boolean>(
    initialFilter === 'new-arrivals' || initialFilter === 'new'
  );

  // Active filter count
  const activeFiltersCount = (selectedCategory !== 'all' ? 1 : 0) +
    (selectedStore !== 'all' ? 1 : 0) +
    (onlyUnder99 ? 1 : 0) +
    (onlyTrending ? 1 : 0) +
    (onlyFeatured ? 1 : 0) +
    (onlyEditorsPick ? 1 : 0) +
    (onlyNewArrivals ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedStore('all');
    setSortBy('featured');
    setOnlyUnder99(false);
    setOnlyTrending(false);
    setOnlyFeatured(false);
    setOnlyEditorsPick(false);
    setOnlyNewArrivals(false);
  };

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matches =
            p.name.toLowerCase().includes(q) ||
            p.tagline.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.tags.some((t) => t.toLowerCase().includes(q));
          if (!matches) return false;
        }

        if (selectedCategory !== 'all' && p.categorySlug !== selectedCategory) {
          return false;
        }

        if (selectedStore !== 'all' && p.store !== selectedStore) {
          return false;
        }

        if (onlyUnder99 && !p.under999 && p.price > 99) {
          return false;
        }

        if (onlyTrending && !p.trending) {
          return false;
        }

        if (onlyFeatured && !p.featured) {
          return false;
        }

        if (onlyEditorsPick && !p.editorsPick) {
          return false;
        }

        if (onlyNewArrivals && !p.newArrival) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [products, searchQuery, selectedCategory, selectedStore, sortBy, onlyUnder99, onlyTrending, onlyFeatured, onlyEditorsPick, onlyNewArrivals]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Title & Mission */}
      <div className="border-b border-brand-border pb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald">
          The Curated Catalog
        </span>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-charcoal mt-1">
          Explore All Discoveries
        </h1>
        <p className="text-sm text-brand-charcoal/70 mt-1 max-w-2xl">
          Verified products from Amazon India, Flipkart, and leading stores. Real prices, no fake discounts, tested for daily utility.
        </p>
      </div>

      {/* Control Bar: Search & Quick Filters */}
      <div className="bg-brand-white p-4 sm:p-6 rounded-2xl border border-brand-border shadow-subtle space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search Field */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-brand-charcoal/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by keyword (e.g. cable, coffee, ergonomic)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-brand-offwhite border border-brand-border text-sm text-brand-charcoal placeholder:text-brand-charcoal/40 focus:outline-none focus:ring-1 focus:ring-brand-emerald"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-charcoal/40 hover:text-brand-charcoal"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Dropdown */}
          <div className="w-full md:w-56">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-brand-offwhite border border-brand-border text-sm font-medium text-brand-charcoal focus:outline-none focus:ring-1 focus:ring-brand-emerald"
            >
              <option value="all">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Selector */}
          <div className="w-full md:w-48">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-brand-offwhite border border-brand-border text-sm font-medium text-brand-charcoal focus:outline-none focus:ring-1 focus:ring-brand-emerald"
            >
              <option value="featured">Featured First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Recently Added</option>
            </select>
          </div>
        </div>

        {/* Secondary Filter Badges */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-brand-border/60 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setOnlyUnder99(!onlyUnder99)}
              className={`px-3 py-1.5 rounded-full font-semibold transition-colors ${
                onlyUnder99
                  ? 'bg-brand-emerald text-brand-white'
                  : 'bg-brand-offwhite text-brand-charcoal/70 hover:bg-brand-softgrey border border-brand-border'
              }`}
            >
              Under ₹99 Only
            </button>

            <button
              onClick={() => setOnlyTrending(!onlyTrending)}
              className={`px-3 py-1.5 rounded-full font-semibold transition-colors ${
                onlyTrending
                  ? 'bg-brand-charcoal text-brand-white'
                  : 'bg-brand-offwhite text-brand-charcoal/70 hover:bg-brand-softgrey border border-brand-border'
              }`}
            >
              Trending Only
            </button>

            <button
              onClick={() => setOnlyFeatured(!onlyFeatured)}
              className={`px-3 py-1.5 rounded-full font-semibold transition-colors ${
                onlyFeatured
                  ? 'bg-brand-charcoal text-brand-white'
                  : 'bg-brand-offwhite text-brand-charcoal/70 hover:bg-brand-softgrey border border-brand-border'
              }`}
            >
              Featured
            </button>

            <button
              onClick={() => setOnlyEditorsPick(!onlyEditorsPick)}
              className={`px-3 py-1.5 rounded-full font-semibold transition-colors ${
                onlyEditorsPick
                  ? 'bg-brand-charcoal text-brand-white'
                  : 'bg-brand-offwhite text-brand-charcoal/70 hover:bg-brand-softgrey border border-brand-border'
              }`}
            >
              Editor&apos;s Pick
            </button>

            <button
              onClick={() => setOnlyNewArrivals(!onlyNewArrivals)}
              className={`px-3 py-1.5 rounded-full font-semibold transition-colors ${
                onlyNewArrivals
                  ? 'bg-brand-charcoal text-brand-white'
                  : 'bg-brand-offwhite text-brand-charcoal/70 hover:bg-brand-softgrey border border-brand-border'
              }`}
            >
              New Arrivals
            </button>

            {/* Store Filter */}
            <select
              value={selectedStore}
              onChange={(e) => setSelectedStore(e.target.value)}
              className="px-2.5 py-1.5 rounded-full bg-brand-offwhite border border-brand-border text-brand-charcoal/70 font-semibold focus:outline-none"
            >
              <option value="all">All Stores</option>
              <option value="Amazon India">Amazon India</option>
              <option value="Flipkart">Flipkart</option>
              <option value="Myntra">Myntra</option>
              <option value="Tata CLiQ">Tata CLiQ</option>
              <option value="Official Store">Official Store</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {activeFiltersCount > 0 && (
            <button
              onClick={resetFilters}
              className="text-xs font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" />
              <span>Reset all ({activeFiltersCount})</span>
            </button>
          )}
        </div>
      </div>

      {/* Catalog Results Header */}
      <div className="flex items-center justify-between text-xs text-brand-charcoal/60">
        <p>
          Showing <strong className="text-brand-charcoal font-semibold">{filteredProducts.length}</strong> verified finds
        </p>
        <span className="text-[11px]">
          Prices verified in Indian Rupees (INR)
        </span>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-16 bg-brand-white rounded-3xl border border-brand-border p-8">
          <div className="w-12 h-12 rounded-full bg-brand-sage/60 text-brand-charcoal mx-auto flex items-center justify-center mb-4">
            <Search className="w-6 h-6 text-brand-emerald" />
          </div>
          <h2 className="font-display font-bold text-xl text-brand-charcoal">
            No matching finds found
          </h2>
          <p className="text-xs sm:text-sm text-brand-charcoal/60 mt-2 max-w-md mx-auto">
            We couldn&apos;t find any products matching your active filters. Try broadening your price range or clearing search keywords.
          </p>
          <button
            onClick={resetFilters}
            className="mt-6 px-5 py-2.5 rounded-full bg-brand-charcoal text-brand-white text-xs font-semibold hover:bg-brand-emerald transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      )}

      {/* Reusable AdSense Placement */}
      <AdSenseSlot slotId="finds-bottom-1" format="horizontal" />
    </div>
  );
}

