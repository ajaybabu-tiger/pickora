'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  ChevronRight,
  BookOpen,
  Filter,
  Check,
  ExternalLink,
  Zap,
} from 'lucide-react';
import { Product, Category, GuideArticle } from '@/data/types';
import { ProductCard } from '@/components/ProductCard';
import { NewsletterBox } from '@/components/NewsletterBox';
import { AdSenseSlot } from '@/components/AdSenseSlot';
import { formatINR } from '@/lib/utils';

interface HomeClientProps {
  initialProducts: Product[];
  categories: Category[];
  guides: GuideArticle[];
}

export function HomeClient({ initialProducts, categories, guides }: HomeClientProps) {
  // Discovery Feed state
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedBadge, setSelectedBadge] = useState<'all' | 'featured' | 'new'>('all');
  const [priceFilter, setPriceFilter] = useState<'all' | 'under500' | 'under1000' | 'above1000'>('all');

  const heroProduct = initialProducts.find(p => p.featured) || initialProducts[0];

  // Filter products for Featured, Trending, Under ₹99, Editor's Picks, New Arrivals
  const featuredProducts = initialProducts.filter(p => p.featured).slice(0, 4);
  const trendingProducts = initialProducts.filter(p => p.trending).slice(0, 4);
  const allUnder99 = initialProducts.filter(p => p.under999 || p.price <= 99);
  const under99Products = allUnder99.slice(0, 4);
  const editorsPicks = initialProducts.filter(p => p.editorsPick).slice(0, 3);
  const newArrivals = initialProducts.filter(p => p.newArrival).slice(0, 4);

  // Filter products for Dynamic Discovery Feed
  const filteredDiscovery = initialProducts.filter(p => {
    if (selectedCategory !== 'all' && p.categorySlug !== selectedCategory) {
      return false;
    }
    if (selectedBadge === 'featured' && !p.featured) return false;
    if (selectedBadge === 'new' && !p.newArrival) return false;
    if (priceFilter === 'under500' && p.price > 500) return false;
    if (priceFilter === 'under1000' && (p.price <= 500 || p.price > 1000)) return false;
    if (priceFilter === 'above1000' && p.price <= 1000) return false;
    return true;
  });

  return (
    <div className="space-y-16 md:space-y-24 pb-16">
      {/* ========================================================
          SECTION A: HERO EXPERIENCE
          Editorial asymmetric composition with live discoveries
      ======================================================== */}
      <section className="relative pt-6 md:pt-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Narrative Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-sage/80 border border-brand-emerald/20 text-brand-charcoal text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-brand-emerald" />
                <span>SHREORA — Shop smarter, not harder</span>
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-brand-charcoal tracking-tight leading-[1.08]">
                Find Something <br />
                <span className="text-brand-emerald italic font-serif">Better.</span>
              </h1>

              <p className="text-base sm:text-lg text-brand-charcoal/70 leading-relaxed max-w-xl">
                Discover products that make everyday life smarter, simpler and more interesting. Zero algorithmic junk, zero fake discounts — only curated items worth knowing about.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/finds"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-charcoal text-brand-white font-semibold text-sm hover:bg-brand-emerald transition-colors shadow-card"
                >
                  <span>Explore the Finds</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="#trending"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-softgrey text-brand-charcoal font-semibold text-sm hover:bg-brand-sage transition-colors border border-brand-border"
                >
                  <span>See What&apos;s Trending</span>
                  <TrendingUp className="w-4 h-4 text-brand-emerald" />
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-brand-border/80">
                <div>
                  <p className="font-display font-extrabold text-xl text-brand-charcoal">100%</p>
                  <p className="text-xs text-brand-charcoal/60 mt-0.5">Editor Tested</p>
                </div>
                <div>
                  <p className="font-display font-extrabold text-xl text-brand-charcoal">₹ INR</p>
                  <p className="text-xs text-brand-charcoal/60 mt-0.5">Verified Pricing</p>
                </div>
                <div>
                  <p className="font-display font-extrabold text-xl text-brand-charcoal">Zero</p>
                  <p className="text-xs text-brand-charcoal/60 mt-0.5">Sponsored Reviews</p>
                </div>
              </div>
            </div>

            {/* Right Asymmetric Composition Column */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {heroProduct ? (
                  <div className="relative rounded-3xl overflow-hidden bg-brand-white border border-brand-border shadow-cardHover group">
                    <div className="relative aspect-[4/3] overflow-hidden bg-brand-softgrey">
                      <img
                        src={heroProduct.thumbnail}
                        alt={heroProduct.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-charcoal text-brand-white">
                          Discovery of the Week
                        </span>
                      </div>
                      <div className="absolute bottom-4 right-4 bg-brand-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-brand-border text-xs font-bold text-brand-charcoal">
                        {formatINR(heroProduct.price)}
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="text-xs text-brand-charcoal/60 font-medium">
                        {heroProduct.category}
                      </div>
                      <Link href={`/finds/${heroProduct.slug}`}>
                        <h3 className="font-display font-bold text-lg text-brand-charcoal hover:text-brand-emerald transition-colors mt-1">
                          {heroProduct.name}
                        </h3>
                      </Link>
                      <p className="text-xs text-brand-charcoal/70 mt-2 line-clamp-2 leading-relaxed">
                        {heroProduct.tagline}
                      </p>
                      <div className="mt-4 pt-4 border-t border-brand-border flex items-center justify-between">
                        <span className="text-xs text-brand-emerald font-semibold inline-flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5" /> Verified {heroProduct.store} Find
                        </span>
                        <Link
                          href={`/finds/${heroProduct.slug}`}
                          className="text-xs font-bold text-brand-charcoal hover:text-brand-emerald inline-flex items-center gap-1"
                        >
                          Explore <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-3xl bg-brand-white border border-brand-border shadow-card p-8 text-center space-y-3">
                    <Sparkles className="w-8 h-8 text-brand-emerald mx-auto" />
                    <h3 className="font-display font-bold text-lg text-brand-charcoal">
                      Curated Finds Coming Soon
                    </h3>
                    <p className="text-xs text-brand-charcoal/60 leading-relaxed">
                      Publish products from the Admin Dashboard to showcase them here immediately.
                    </p>
                    <Link
                      href="/admin"
                      className="inline-flex items-center gap-1 text-xs font-bold text-brand-emerald hover:underline"
                    >
                      Open Admin Portal <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}

                {/* Overlapping Floating Micro-Badge */}
                <div className="absolute -bottom-6 -left-4 sm:-left-6 bg-brand-white p-3.5 rounded-2xl shadow-modal border border-brand-border flex items-center gap-3 max-w-[240px] animate-fade-in">
                  <div className="w-10 h-10 rounded-xl bg-brand-emerald/10 text-brand-emerald flex items-center justify-center font-bold text-base shrink-0">
                    ₹
                  </div>
                  <div>
                    <p className="text-xs font-bold text-brand-charcoal">Under ₹99 Picks</p>
                    <p className="text-[11px] text-brand-charcoal/60">
                      {allUnder99.length} verified {allUnder99.length === 1 ? 'item' : 'items'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION B: TRENDING NOW
          "What's Catching Attention"
      ======================================================== */}
      <section id="trending" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-emerald mb-1">
              <TrendingUp className="w-4 h-4" />
              <span>Trending Now</span>
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-charcoal">
              What&apos;s Catching Attention
            </h2>
          </div>
          <Link
            href="/finds?filter=trending"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-charcoal hover:text-brand-emerald transition-colors"
          >
            <span>See All Trending</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {trendingProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10 bg-brand-white rounded-2xl border border-brand-border text-xs text-brand-charcoal/60">
            No trending products published yet.
          </div>
        )}
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-emerald mb-1">
                <Sparkles className="w-4 h-4" />
                <span>Featured Finds</span>
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-charcoal">
                Spotlight Selections
              </h2>
            </div>
            <Link
              href="/finds?filter=featured"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-charcoal hover:text-brand-emerald transition-colors"
            >
              <span>See All Featured</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* ========================================================
          SECTION C: EXPLORE CATEGORIES (All 8 Categories)
      ======================================================== */}
      <section className="bg-brand-softgrey/50 py-16 border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald">
              Curated Taxonomy
            </span>
            <h2 className="font-display font-extrabold text-3xl text-brand-charcoal mt-1">
              Explore by Category
            </h2>
            <p className="text-sm text-brand-charcoal/70 mt-2">
              Browse through dedicated aisles of tested, purpose-driven products.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => {
              const liveCount = initialProducts.filter(p => p.categorySlug === category.slug).length;
              return (
                <Link
                  key={category.id}
                  href={`/categories/${category.slug}`}
                  className="group relative rounded-2xl overflow-hidden bg-brand-white border border-brand-border shadow-subtle hover:shadow-cardHover transition-all flex flex-col"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-brand-softgrey">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/80 via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-3 left-3 right-3 text-brand-white">
                      <h3 className="font-display font-bold text-base leading-snug">
                        {category.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <p className="text-xs text-brand-charcoal/70 line-clamp-2 leading-relaxed">
                      {category.description}
                    </p>
                    <div className="mt-3 pt-3 border-t border-brand-border flex items-center justify-between text-xs font-semibold text-brand-charcoal group-hover:text-brand-emerald transition-colors">
                      <span>{liveCount} {liveCount === 1 ? 'item' : 'items'}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION D: THE UNDER ₹99 COLLECTION
          "Great Finds. Smaller Budgets."
      ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-brand-sage/40 border border-brand-sage p-6 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-emerald text-brand-white mb-2">
                Budget Heroics
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-charcoal">
                Great Finds. Smaller Budgets.
              </h2>
              <p className="text-sm text-brand-charcoal/70 mt-1 max-w-xl">
                High-utility products verified under ₹99 that punch far above their weight. No disposable trinkets.
              </p>
            </div>

            <Link
              href="/collections/under-99"
              className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-full bg-brand-charcoal text-brand-white hover:bg-brand-emerald transition-colors shrink-0"
            >
              <span>View All Under ₹99</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {under99Products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {under99Products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-8 bg-brand-white/70 rounded-2xl border border-brand-border text-xs text-brand-charcoal/60">
              No Under ₹99 products published yet.
            </div>
          )}
        </div>
      </section>

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-emerald mb-1">
                <Zap className="w-4 h-4" />
                <span>Fresh Additions</span>
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-charcoal">
                New Arrivals
              </h2>
            </div>
            <Link
              href="/finds?filter=new-arrivals"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-charcoal hover:text-brand-emerald transition-colors"
            >
              <span>See All New Arrivals</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Compliant In-Feed AdSense Placeholder (Disabled by default) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdSenseSlot slotId="home-feed-1" format="horizontal" />
      </div>

      {/* ========================================================
          SECTION E: EDITOR'S PICKS
          "Handpicked for You" with deeper editorial reviews
      ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald">
            In-Depth Evaluation
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-charcoal mt-1">
            Handpicked for You
          </h2>
          <p className="text-sm text-brand-charcoal/70 mt-1">
            Detailed breakdowns explaining exactly why each item earned a permanent place on our desks and in our homes.
          </p>
        </div>

        {editorsPicks.length > 0 ? (
          <div className="space-y-8">
            {editorsPicks.map((product, idx) => (
            <div
              key={product.id}
              className={`rounded-3xl bg-brand-white border border-brand-border p-6 sm:p-8 shadow-card flex flex-col ${
                idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'
              } gap-8 items-center`}
            >
              {/* Product Visual */}
              <div className="w-full lg:w-1/2 relative aspect-[16/10] rounded-2xl overflow-hidden bg-brand-softgrey">
                <img
                  src={product.thumbnail}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-charcoal text-brand-white">
                    Editor’s Choice
                  </span>
                </div>
              </div>

              {/* Product Editorial Rationale */}
              <div className="w-full lg:w-1/2 space-y-4">
                <div className="flex items-center gap-2 text-xs text-brand-charcoal/60">
                  <span className="font-semibold text-brand-charcoal">{product.category}</span>
                  <span>•</span>
                  <span>Verified {product.store}</span>
                </div>

                <Link href={`/finds/${product.slug}`}>
                  <h3 className="font-display font-bold text-2xl text-brand-charcoal hover:text-brand-emerald transition-colors">
                    {product.name}
                  </h3>
                </Link>

                <p className="text-xs font-semibold text-brand-emerald uppercase tracking-wider">
                  Why We Selected This
                </p>

                <p className="text-sm text-brand-charcoal/80 leading-relaxed italic bg-brand-offwhite p-4 rounded-xl border border-brand-border/60 line-clamp-4">
                  &ldquo;{product.editorialReview || product.description}&rdquo;
                </p>

                <div className="space-y-1.5 pt-2">
                  <p className="text-xs font-bold text-brand-charcoal uppercase tracking-wider">
                    Key Advantages
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-brand-charcoal/70">
                    {product.pros.slice(0, 4).map((pro, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <Check className="w-3.5 h-3.5 text-brand-emerald shrink-0 mt-0.5" />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-brand-border">
                  <div>
                    <span className="text-xs text-brand-charcoal/50 block">Current Price</span>
                    <span className="font-display font-extrabold text-xl text-brand-charcoal">
                      {formatINR(product.price)}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Link
                      href={`/finds/${product.slug}`}
                      className="text-xs font-semibold px-4 py-2.5 rounded-xl bg-brand-softgrey text-brand-charcoal hover:bg-brand-sage transition-colors"
                    >
                      Read Full Review
                    </Link>

                    <a
                      href={product.affiliateUrl}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-xl bg-brand-emerald text-brand-white hover:bg-brand-emeraldDark transition-colors shadow-subtle"
                    >
                      <span>View Deal</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 bg-brand-white rounded-2xl border border-brand-border text-xs text-brand-charcoal/60">
            No Editor&apos;s Picks published yet.
          </div>
        )}
      </section>

      {/* ========================================================
          SECTION F: DYNAMIC DISCOVERY FEED
          Interactive category filters, price filters & sort
      ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald">
              Interactive Catalog
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-charcoal mt-1">
              Discover Something New
            </h2>
            <p className="text-sm text-brand-charcoal/70 mt-1">
              Filter by aisle or budget to surface the exact upgrade for your lifestyle.
            </p>
          </div>

          <Link
            href="/finds"
            className="text-xs font-bold text-brand-charcoal hover:text-brand-emerald inline-flex items-center gap-1"
          >
            Open Full Directory <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-brand-white border border-brand-border shadow-subtle mb-8">
          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-colors shrink-0 ${
                selectedCategory === 'all'
                  ? 'bg-brand-charcoal text-brand-white'
                  : 'bg-brand-offwhite text-brand-charcoal/70 hover:bg-brand-softgrey'
              }`}
            >
              All Categories
            </button>
            {categories.slice(0, 5).map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-colors shrink-0 ${
                  selectedCategory === cat.slug
                    ? 'bg-brand-emerald text-brand-white'
                    : 'bg-brand-offwhite text-brand-charcoal/70 hover:bg-brand-softgrey'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Price Range & Spotlight Filter */}
          <div className="flex items-center gap-2 text-xs font-semibold text-brand-charcoal/70">
            <select
              value={selectedBadge}
              onChange={(e) => setSelectedBadge(e.target.value as any)}
              className="px-3 py-1.5 rounded-lg bg-brand-offwhite border border-brand-border text-brand-charcoal text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-emerald"
            >
              <option value="all">All Finds</option>
              <option value="featured">Featured Only</option>
              <option value="new">New Arrivals</option>
            </select>
            <span className="hidden sm:inline">Price:</span>
            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value as any)}
              className="px-3 py-1.5 rounded-lg bg-brand-offwhite border border-brand-border text-brand-charcoal text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-emerald"
            >
              <option value="all">Any Price</option>
              <option value="under500">Under ₹500</option>
              <option value="under1000">₹500 - ₹1,000</option>
              <option value="above1000">Above ₹1,000</option>
            </select>
          </div>
        </div>

        {/* Filtered Grid */}
        {filteredDiscovery.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredDiscovery.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-brand-white rounded-2xl border border-brand-border p-8">
            <p className="font-display font-bold text-lg text-brand-charcoal">
              No products match this specific filter
            </p>
            <p className="text-xs text-brand-charcoal/60 mt-1">
              Try resetting the price filter or selecting another category.
            </p>
            <button
              onClick={() => { setSelectedCategory('all'); setSelectedBadge('all'); setPriceFilter('all'); }}
              className="mt-4 text-xs font-semibold px-4 py-2 rounded-full bg-brand-charcoal text-brand-white hover:bg-brand-emerald transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* ========================================================
          SECTION G: PRODUCT GUIDES & ARTICLES
          Original digital magazine articles
      ======================================================== */}
      <section className="bg-brand-softgrey/30 py-16 border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                The Magazine
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-charcoal mt-1">
                Editorial Product Guides
              </h2>
              <p className="text-sm text-brand-charcoal/70 mt-1">
                Thoughtful essays, buyer blueprints, and ergonomic breakdowns written by our editors.
              </p>
            </div>

            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-charcoal hover:text-brand-emerald transition-colors"
            >
              <span>View All Guides</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {guides.slice(0, 3).map((guide) => (
              <article
                key={guide.id}
                className="group flex flex-col bg-brand-white rounded-2xl border border-brand-border overflow-hidden shadow-subtle hover:shadow-cardHover transition-all"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-brand-softgrey">
                  <img
                    src={guide.coverImage}
                    alt={guide.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-full bg-brand-charcoal/90 text-brand-white backdrop-blur-md">
                      {guide.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-brand-charcoal/50 mb-2">
                      <span>{guide.readTime}</span>
                      <span>•</span>
                      <span>{guide.publishDate}</span>
                    </div>

                    <Link href={`/guides/${guide.slug}`}>
                      <h3 className="font-display font-bold text-lg text-brand-charcoal group-hover:text-brand-emerald transition-colors leading-snug">
                        {guide.title}
                      </h3>
                    </Link>

                    <p className="mt-2 text-xs text-brand-charcoal/70 line-clamp-2 leading-relaxed">
                      {guide.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-brand-border flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img
                        src={guide.author.avatar}
                        alt={guide.author.name}
                        className="w-6 h-6 rounded-full object-cover"
                      />
                      <span className="text-xs font-semibold text-brand-charcoal">
                        {guide.author.name}
                      </span>
                    </div>

                    <Link
                      href={`/guides/${guide.slug}`}
                      className="text-xs font-bold text-brand-emerald group-hover:underline inline-flex items-center gap-1"
                    >
                      Read <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION H: NEWSLETTER
          "Good Finds, Delivered."
      ======================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <NewsletterBox />
      </div>
    </div>
  );
}

