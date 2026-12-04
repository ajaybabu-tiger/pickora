'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { Search, X, Sparkles } from 'lucide-react';
import { Product, Category } from '@/data/types';
import { ProductCard } from '@/components/ProductCard';
import { AdSenseSlot } from '@/components/AdSenseSlot';
import { useLiveProducts } from '@/lib/useLiveProducts';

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
  const liveProducts = useLiveProducts(products);
  const [searchQuery, setSearchQuery] = useState(initialQuery || '');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'all');
  const [selectedStore, setSelectedStore] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<'all' | 'under499' | 'under999' | '500-1499' | 'above1500'>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'rating-desc' | 'price-asc' | 'price-desc' | 'newest'>('featured');
  const [onlyUnder999, setOnlyUnder999] = useState<boolean>(
    initialFilter === 'under999' || initialFilter === 'under99'
  );
  const [onlyTrending, setOnlyTrending] = useState<boolean>(initialFilter === 'trending');
  const [onlyFeatured, setOnlyFeatured] = useState<boolean>(initialFilter === 'featured');
  const [onlyEditorsPick, setOnlyEditorsPick] = useState<boolean>(initialFilter === 'editors-pick');
  const [onlyNewArrivals, setOnlyNewArrivals] = useState<boolean>(
    initialFilter === 'new-arrivals' || initialFilter === 'new'
  );

  useEffect(() => {
    setSearchQuery(initialQuery || '');
    setSelectedCategory(initialCategory || 'all');
    setOnlyUnder999(initialFilter === 'under999' || initialFilter === 'under99');
    setOnlyTrending(initialFilter === 'trending');
    setOnlyFeatured(initialFilter === 'featured');
    setOnlyEditorsPick(initialFilter === 'editors-pick');
    setOnlyNewArrivals(initialFilter === 'new-arrivals' || initialFilter === 'new');
  }, [initialCategory, initialFilter, initialQuery]);

  const activeFiltersCount =
    (selectedCategory !== 'all' ? 1 : 0) +
    (selectedStore !== 'all' ? 1 : 0) +
    (priceRange !== 'all' ? 1 : 0) +
    (onlyUnder999 ? 1 : 0) +
    (onlyTrending ? 1 : 0) +
    (onlyFeatured ? 1 : 0) +
    (onlyEditorsPick ? 1 : 0) +
    (onlyNewArrivals ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedStore('all');
    setPriceRange('all');
    setSortBy('featured');
    setOnlyUnder999(false);
    setOnlyTrending(false);
    setOnlyFeatured(false);
    setOnlyEditorsPick(false);
    setOnlyNewArrivals(false);
  };

  const filteredProducts = useMemo(() => {
    return liveProducts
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

        if (selectedCategory !== 'all' && p.categorySlug !== selectedCategory) return false;
        if (selectedStore !== 'all' && p.store !== selectedStore) return false;

        if (priceRange === 'under499' && p.price > 499) return false;
        if (priceRange === 'under999' && p.price > 999) return false;
        if (priceRange === '500-1499' && (p.price < 500 || p.price > 1499)) return false;
        if (priceRange === 'above1500' && p.price < 1500) return false;

        if (onlyUnder999 && !p.under999 && p.price > 999) return false;
        if (onlyTrending && !p.trending) return false;
        if (onlyFeatured && !p.featured) return false;
        if (onlyEditorsPick && !p.editorsPick) return false;
        if (onlyNewArrivals && !p.newArrival) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating-desc') {
          const rDiff = (b.rating || 0) - (a.rating || 0);
          if (rDiff !== 0) return rDiff;
          return (b.ratingCount || 0) - (a.ratingCount || 0);
        }
        if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [
    liveProducts,
    searchQuery,
    selectedCategory,
    selectedStore,
    priceRange,
    sortBy,
    onlyUnder999,
    onlyTrending,
    onlyFeatured,
    onlyEditorsPick,
    onlyNewArrivals,
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-brand-lavender/75 via-white to-brand-blush/70 border border-brand-border p-6 sm:p-10 shadow-subtle">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-purple">
          <Sparkles className="w-3.5 h-3.5" />
          Curated Discovery Catalog
        </span>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-plum mt-1">
          Explore All Discoveries
        </h1>
        <p className="text-sm text-brand-muted mt-2 max-w-2xl leading-relaxed">
          Browse handpicked gadgets, fashion, home living, lifestyle essentials, and everyday tools with verified retail pricing.
        </p>
      </div>

      {/* Control Bar */}
      <div className="bg-white p-4 sm:p-6 rounded-3xl border border-brand-border shadow-card space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search Input */}
          <div className="relative md:col-span-5">
            <Search className="w-4 h-4 text-brand-purple absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by product name or keyword..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-brand-canvas border border-brand-border text-sm text-brand-plum placeholder:text-brand-muted/60 focus:outline-none focus:ring-2 focus:ring-brand-purple"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-plum"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Dropdown */}
          <div className="md:col-span-3">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter by category"
              className="w-full px-3.5 py-2.5 rounded-xl bg-brand-canvas border border-brand-border text-sm font-medium text-brand-plum focus:outline-none focus:ring-2 focus:ring-brand-purple"
            >
              <option value="all">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range Dropdown */}
          <div className="md:col-span-2">
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value as any)}
              aria-label="Filter by price range"
              className="w-full px-3 py-2.5 rounded-xl bg-brand-canvas border border-brand-border text-sm font-medium text-brand-plum focus:outline-none focus:ring-2 focus:ring-brand-purple"
            >
              <option value="all">All Prices</option>
              <option value="under499">Under ₹499</option>
              <option value="under999">Under ₹999</option>
              <option value="500-1499">₹500 – ₹1,499</option>
              <option value="above1500">₹1,500+</option>
            </select>
          </div>

          {/* Sort Selector */}
          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              aria-label="Sort products"
              className="w-full px-3 py-2.5 rounded-xl bg-brand-canvas border border-brand-border text-sm font-medium text-brand-plum focus:outline-none focus:ring-2 focus:ring-brand-purple"
            >
              <option value="featured">Featured First</option>
              <option value="rating-desc">Highest Rated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Recently Added</option>
            </select>
          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-brand-border text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setOnlyUnder999(!onlyUnder999)}
              className={`px-3.5 py-1.5 rounded-full font-semibold transition-colors ${
                onlyUnder999
                  ? 'bg-brand-purple text-white'
                  : 'bg-brand-canvas text-brand-muted hover:bg-brand-lavender/50 hover:text-brand-plum border border-brand-border'
              }`}
            >
              Under ₹999
            </button>

            <button
              onClick={() => setOnlyTrending(!onlyTrending)}
              className={`px-3.5 py-1.5 rounded-full font-semibold transition-colors ${
                onlyTrending
                  ? 'bg-brand-purple text-white'
                  : 'bg-brand-canvas text-brand-muted hover:bg-brand-lavender/50 hover:text-brand-plum border border-brand-border'
              }`}
            >
              Trending
            </button>

            <button
              onClick={() => setOnlyEditorsPick(!onlyEditorsPick)}
              className={`px-3.5 py-1.5 rounded-full font-semibold transition-colors ${
                onlyEditorsPick
                  ? 'bg-brand-purple text-white'
                  : 'bg-brand-canvas text-brand-muted hover:bg-brand-lavender/50 hover:text-brand-plum border border-brand-border'
              }`}
            >
              Editor&apos;s Picks
            </button>

            <button
              onClick={() => setOnlyFeatured(!onlyFeatured)}
              className={`px-3.5 py-1.5 rounded-full font-semibold transition-colors ${
                onlyFeatured
                  ? 'bg-brand-plum text-white'
                  : 'bg-brand-canvas text-brand-muted hover:bg-brand-lavender/50 hover:text-brand-plum border border-brand-border'
              }`}
            >
              Featured
            </button>

            <button
              onClick={() => setOnlyNewArrivals(!onlyNewArrivals)}
              className={`px-3.5 py-1.5 rounded-full font-semibold transition-colors ${
                onlyNewArrivals
                  ? 'bg-brand-plum text-white'
                  : 'bg-brand-canvas text-brand-muted hover:bg-brand-lavender/50 hover:text-brand-plum border border-brand-border'
              }`}
            >
              New Arrivals
            </button>

            <select
              value={selectedStore}
              onChange={(e) => setSelectedStore(e.target.value)}
              aria-label="Filter by store"
              className="px-3 py-1.5 rounded-full bg-brand-canvas border border-brand-border text-brand-plum font-semibold focus:outline-none"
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
              className="text-xs font-semibold text-brand-purple hover:text-brand-purpleHover flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear filters ({activeFiltersCount})</span>
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-brand-muted">
        <p>
          Showing <strong className="text-brand-plum font-semibold">{filteredProducts.length}</strong>{' '}
          {filteredProducts.length === 1 ? 'product' : 'products'}
        </p>
        <span className="text-[11px]">Prices displayed in Indian Rupees (INR)</span>
      </div>

      {/* Product Grid or Empty State */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-3xl border border-brand-border p-8 shadow-subtle">
          <div className="w-12 h-12 rounded-full bg-brand-lavender text-brand-purple mx-auto flex items-center justify-center mb-4">
            <Search className="w-6 h-6" />
          </div>
          <h2 className="font-display font-bold text-xl text-brand-plum">
            No matching products found
          </h2>
          <p className="text-xs sm:text-sm text-brand-muted mt-2 max-w-md mx-auto">
            No items match your current search or filter combination. Try clearing filters to explore the full catalog.
          </p>
          <button
            onClick={resetFilters}
            className="mt-6 px-6 py-2.5 rounded-full bg-brand-purple text-white text-xs font-semibold hover:bg-brand-purpleHover transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      )}

      <AdSenseSlot slotId="finds-bottom-1" format="horizontal" />
    </div>
  );
}
