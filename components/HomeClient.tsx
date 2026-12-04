'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Sparkles,
  TrendingUp,
  Check,
  ExternalLink,
  BookOpen,
  Zap,
  ShieldCheck,
  Laptop,
  ShoppingBag,
  Home,
  Compass,
  Heart,
  Package,
  Clock,
} from 'lucide-react';
import { Product, Category, GuideArticle } from '@/data/types';
import { formatINR } from '@/lib/utils';
import { ProductCard } from '@/components/ProductCard';
import { NewsletterBox } from '@/components/NewsletterBox';
import { AdSenseSlot } from '@/components/AdSenseSlot';
import { RevealOnScroll } from '@/components/RevealOnScroll';
import { useLiveProducts } from '@/lib/useLiveProducts';

interface HomeClientProps {
  initialProducts: Product[];
  categories: Category[];
  guides: GuideArticle[];
}

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'tech-gadgets': Laptop,
  'fashion-accessories': ShoppingBag,
  'home-living': Home,
  lifestyle: Compass,
  'beauty-personal-care': Heart,
  'everyday-essentials': Package,
};

const CATEGORY_PASTELS = [
  'bg-brand-lavender/65',
  'bg-brand-blush/70',
  'bg-white',
  'bg-brand-lavender/45',
  'bg-brand-blush/55',
  'bg-white',
];

export function HomeClient({ initialProducts, categories, guides }: HomeClientProps) {
  const liveProducts = useLiveProducts(initialProducts);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [priceFilter, setPriceFilter] = useState<'all' | 'under500' | 'under999' | 'above999'>('all');
  const [selectedBadge, setSelectedBadge] = useState<'all' | 'trending' | 'editors-pick' | 'new'>('all');

  const heroPrimary = liveProducts.find((p) => p.featured) || liveProducts[0];
  const heroSecondary = liveProducts.filter((p) => p.id !== heroPrimary?.id).slice(0, 2);

  const trendingProducts = liveProducts.filter((p) => p.trending).slice(0, 4);
  const editorsPicks = liveProducts.filter((p) => p.editorsPick).slice(0, 3);
  const newArrivals = liveProducts.filter((p) => p.newArrival).slice(0, 4);
  const allUnder999 = liveProducts.filter((p) => p.under999 || p.price <= 999);
  const under999Products = allUnder999.slice(0, 4);
  const recentlyAdded = [...liveProducts]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 4);

  const filteredDiscovery = liveProducts.filter((p) => {
    if (selectedCategory !== 'all' && p.categorySlug !== selectedCategory) return false;
    if (selectedBadge === 'trending' && !p.trending) return false;
    if (selectedBadge === 'editors-pick' && !p.editorsPick) return false;
    if (selectedBadge === 'new' && !p.newArrival) return false;
    if (priceFilter === 'under500' && p.price > 500) return false;
    if (priceFilter === 'under999' && p.price > 999) return false;
    if (priceFilter === 'above999' && p.price <= 999) return false;
    return true;
  });

  return (
    <div className="space-y-16 md:space-y-24 pb-16">
      {/* ========================================================
          SECTION A: HERO EXPERIENCE (Dreamy Lavender + Blush Pink)
      ======================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-lavender via-brand-canvas to-brand-blush border-b border-brand-border">
        {/* Subtle Decorative Pastel Orbs */}
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-brand-softLavender/35 blur-3xl pointer-events-none animate-float-slow"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 right-0 w-80 h-80 rounded-full bg-brand-blush/80 blur-3xl pointer-events-none"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Narrative Column */}
            <div className="lg:col-span-7 space-y-6 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 backdrop-blur-sm border border-brand-softLavender/60 text-brand-plum text-xs font-semibold shadow-subtle">
                <Sparkles className="w-3.5 h-3.5 text-brand-purple" />
                <span>SHREORA — Discover. Choose. Enjoy.</span>
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-brand-plum tracking-tight leading-[1.1]">
                Discover Products <br className="hidden sm:block" />
                You&apos;ll{' '}
                <span className="text-brand-purple">Love.</span>
              </h1>

              <p className="text-base sm:text-lg text-brand-muted leading-relaxed max-w-xl">
                Explore handpicked gadgets, lifestyle essentials and everyday finds that make life better.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/finds"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-purple text-white font-semibold text-sm hover:bg-brand-purpleHover transition-all shadow-card hover:-translate-y-0.5"
                >
                  <span>Explore Discoveries</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/categories"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/90 text-brand-plum font-semibold text-sm hover:bg-white border border-brand-softLavender transition-all shadow-subtle"
                >
                  <span>Browse Categories</span>
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-brand-plum/10 max-w-lg">
                <div>
                  <p className="font-display font-bold text-lg sm:text-xl text-brand-plum">Curated</p>
                  <p className="text-xs text-brand-muted mt-0.5">Handpicked Finds</p>
                </div>
                <div>
                  <p className="font-display font-bold text-lg sm:text-xl text-brand-plum">₹ INR</p>
                  <p className="text-xs text-brand-muted mt-0.5">Verified Pricing</p>
                </div>
                <div>
                  <p className="font-display font-bold text-lg sm:text-xl text-brand-plum">Honest</p>
                  <p className="text-xs text-brand-muted mt-0.5">Clear Disclosures</p>
                </div>
              </div>
            </div>

            {/* Right Product Collage */}
            <div className="lg:col-span-5 relative animate-fade-in">
              {heroPrimary ? (
                <div className="space-y-4">
                  <div className="relative rounded-3xl overflow-hidden bg-white border border-brand-border shadow-cardHover group">
                    <div className="relative aspect-[4/3] overflow-hidden bg-brand-canvas">
                      <img
                        src={heroPrimary.thumbnail}
                        alt={heroPrimary.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-plum text-white shadow-subtle">
                          Spotlight Find
                        </span>
                      </div>
                      <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-brand-border text-xs font-bold text-brand-plum shadow-subtle">
                        {formatINR(heroPrimary.price)}
                      </div>
                    </div>

                    <div className="p-5 sm:p-6">
                      <div className="text-xs text-brand-purple font-semibold">
                        {heroPrimary.category}
                      </div>
                      <Link href={`/finds/${heroPrimary.slug}`}>
                        <h2 className="font-display font-bold text-lg text-brand-plum hover:text-brand-purple transition-colors mt-1 line-clamp-1">
                          {heroPrimary.name}
                        </h2>
                      </Link>
                      {heroPrimary.tagline && (
                        <p className="text-xs text-brand-muted mt-1.5 line-clamp-2 leading-relaxed">
                          {heroPrimary.tagline}
                        </p>
                      )}
                      <div className="mt-4 pt-3.5 border-t border-brand-border flex items-center justify-between">
                        <span className="text-xs text-brand-muted font-medium inline-flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-brand-purple" />
                          {heroPrimary.store}
                        </span>
                        <Link
                          href={`/finds/${heroPrimary.slug}`}
                          className="text-xs font-bold text-brand-purple hover:text-brand-purpleHover inline-flex items-center gap-1"
                        >
                          View Find <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>

                  {heroSecondary.length > 0 && (
                    <div className="grid grid-cols-2 gap-3">
                      {heroSecondary.map((item) => (
                        <Link
                          key={item.id}
                          href={`/finds/${item.slug}`}
                          className="flex items-center gap-3 p-2.5 rounded-2xl bg-white/90 backdrop-blur-sm border border-brand-border shadow-subtle hover:shadow-card hover:border-brand-softLavender transition-all group"
                        >
                          <img
                            src={item.thumbnail}
                            alt={item.name}
                            className="w-12 h-12 rounded-xl object-cover bg-brand-canvas shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-brand-plum group-hover:text-brand-purple truncate">
                              {item.name}
                            </p>
                            <p className="text-[11px] font-semibold text-brand-purple mt-0.5">
                              {formatINR(item.price)}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="rounded-3xl bg-white border border-brand-border shadow-card p-8 text-center space-y-3">
                  <Sparkles className="w-8 h-8 text-brand-purple mx-auto" />
                  <h2 className="font-display font-bold text-lg text-brand-plum">
                    Curated Finds Coming Soon
                  </h2>
                  <p className="text-xs text-brand-muted leading-relaxed">
                    Publish products from the Admin Dashboard to showcase them here immediately.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION B: EXPLORE CATEGORIES (6 Official Categories)
      ======================================================== */}
      <RevealOnScroll>
        <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-purple">
                Curated Categories
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-plum mt-1">
                Explore by Interest
              </h2>
              <p className="text-sm text-brand-muted mt-1 max-w-xl">
                Browse thoughtfully organized categories across gadgets, fashion, home essentials, and lifestyle picks.
              </p>
            </div>
            <Link
              href="/categories"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-purple hover:text-brand-purpleHover transition-colors"
            >
              <span>All Categories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, idx) => {
              const liveCount = liveProducts.filter((p) => p.categorySlug === category.slug).length;
              const Icon = CATEGORY_ICONS[category.slug] || Sparkles;
              const cardBg = CATEGORY_PASTELS[idx % CATEGORY_PASTELS.length];

              return (
                <Link
                  key={category.id}
                  href={`/categories/${category.slug}`}
                  className={`group rounded-3xl ${cardBg} border border-brand-border overflow-hidden shadow-subtle hover:shadow-cardHover hover:-translate-y-1 transition-all duration-300 flex flex-col`}
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-white">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-plum/70 via-brand-plum/10 to-transparent" />
                    <div className="absolute top-3 left-3 w-9 h-9 rounded-xl bg-white/95 backdrop-blur-sm flex items-center justify-center text-brand-purple shadow-subtle">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="absolute bottom-3 left-4 right-4">
                      <h3 className="font-display font-bold text-lg text-white leading-snug">
                        {category.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <p className="text-xs text-brand-muted line-clamp-2 leading-relaxed">
                      {category.description}
                    </p>
                    <div className="mt-4 pt-3 border-t border-brand-plum/10 flex items-center justify-between text-xs font-semibold text-brand-plum group-hover:text-brand-purple transition-colors">
                      <span>
                        {liveCount > 0 ? `${liveCount} ${liveCount === 1 ? 'find' : 'finds'}` : 'Explore category'}
                      </span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </RevealOnScroll>

      {/* ========================================================
          SECTION C: TRENDING FINDS
      ======================================================== */}
      <RevealOnScroll>
        <section id="trending" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-purple mb-1">
                <TrendingUp className="w-4 h-4" />
                <span>Trending Finds</span>
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-plum">
                What&apos;s Catching Attention
              </h2>
            </div>
            <Link
              href="/finds?filter=trending"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-purple hover:text-brand-purpleHover transition-colors"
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
            <div className="text-center py-10 bg-white rounded-2xl border border-brand-border text-xs text-brand-muted">
              No trending products published yet.
            </div>
          )}
        </section>
      </RevealOnScroll>

      {/* ========================================================
          SECTION D: EDITOR'S PICKS ("Handpicked for You")
      ======================================================== */}
      {editorsPicks.length > 0 && (
        <RevealOnScroll>
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-purple">
                Editor&apos;s Picks
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-plum mt-1">
                Handpicked for You
              </h2>
              <p className="text-sm text-brand-muted mt-1">
                Standout selections highlighted for usefulness, thoughtful design, and everyday value.
              </p>
            </div>

            <div className="space-y-8">
              {editorsPicks.map((product, idx) => (
                <div
                  key={product.id}
                  className={`rounded-3xl bg-white border border-brand-border p-6 sm:p-8 shadow-card flex flex-col ${
                    idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'
                  } gap-8 items-center`}
                >
                  <div className="w-full lg:w-1/2 relative aspect-[16/10] rounded-2xl overflow-hidden bg-brand-canvas border border-brand-border">
                    <img
                      src={product.thumbnail}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-plum text-white">
                        Editor&apos;s Pick
                      </span>
                    </div>
                  </div>

                  <div className="w-full lg:w-1/2 space-y-4">
                    <div className="flex items-center gap-2 text-xs text-brand-muted">
                      <span className="font-semibold text-brand-purple">{product.category}</span>
                      <span>•</span>
                      <span>{product.store}</span>
                    </div>

                    <Link href={`/finds/${product.slug}`}>
                      <h3 className="font-display font-bold text-2xl text-brand-plum hover:text-brand-purple transition-colors">
                        {product.name}
                      </h3>
                    </Link>

                    <p className="text-sm text-brand-muted leading-relaxed bg-brand-canvas p-4 rounded-2xl border border-brand-border line-clamp-4">
                      {product.editorialReview || product.description}
                    </p>

                    {product.pros.length > 0 && (
                      <div className="space-y-1.5 pt-1">
                        <p className="text-xs font-bold text-brand-plum uppercase tracking-wider">
                          Highlights
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-brand-muted">
                          {product.pros.slice(0, 4).map((pro, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <Check className="w-3.5 h-3.5 text-brand-purple shrink-0 mt-0.5" />
                              <span>{pro}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-brand-border">
                      <div>
                        <span className="text-xs text-brand-muted block">Current Price</span>
                        <span className="font-display font-extrabold text-xl text-brand-plum">
                          {formatINR(product.price)}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <Link
                          href={`/finds/${product.slug}`}
                          className="text-xs font-semibold px-4 py-2.5 rounded-xl bg-brand-lavender/60 text-brand-plum hover:bg-brand-lavender transition-colors"
                        >
                          View Details
                        </Link>

                        <a
                          href={product.affiliateUrl}
                          target="_blank"
                          rel="noopener noreferrer sponsored"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-xl bg-brand-purple text-white hover:bg-brand-purpleHover transition-colors shadow-subtle"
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
          </section>
        </RevealOnScroll>
      )}

      {/* ========================================================
          SECTION E: BEST FINDS UNDER ₹999 (Dreamy Lavender Showcase)
      ======================================================== */}
      <RevealOnScroll>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-brand-lavender/65 border border-brand-softLavender/60 p-6 sm:p-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-purple text-white mb-2">
                  Budget Favorites
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-plum">
                  Best Finds Under ₹999
                </h2>
                <p className="text-sm text-brand-muted mt-1 max-w-xl">
                  Thoughtful everyday upgrades, accessories, and practical tools priced under ₹999.
                </p>
              </div>

              <Link
                href="/collections/under-999"
                className="inline-flex items-center gap-1.5 text-xs font-bold px-5 py-2.5 rounded-full bg-brand-purple text-white hover:bg-brand-purpleHover transition-colors shrink-0 shadow-subtle"
              >
                <span>View All Under ₹999</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {under999Products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {under999Products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-8 bg-white/80 rounded-2xl border border-brand-border text-xs text-brand-muted">
                No products under ₹999 published yet.
              </div>
            )}
          </div>
        </section>
      </RevealOnScroll>

      {/* ========================================================
          SECTION F: NEW ARRIVALS & RECENTLY ADDED
      ======================================================== */}
      {newArrivals.length > 0 && (
        <RevealOnScroll>
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-purple mb-1">
                  <Zap className="w-4 h-4" />
                  <span>Fresh Additions</span>
                </div>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-plum">
                  New Arrivals
                </h2>
              </div>
              <Link
                href="/finds?filter=new-arrivals"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-purple hover:text-brand-purpleHover transition-colors"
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
        </RevealOnScroll>
      )}

      {recentlyAdded.length > 0 && (
        <RevealOnScroll>
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-brand-blush/50 border border-brand-border p-6 sm:p-10">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-purple mb-1">
                    <Clock className="w-4 h-4" />
                    <span>Latest Updates</span>
                  </div>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-plum">
                    Recently Added
                  </h2>
                </div>
                <Link
                  href="/finds"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-purple hover:text-brand-purpleHover transition-colors"
                >
                  <span>Browse Full Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {recentlyAdded.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </section>
        </RevealOnScroll>
      )}

      {/* Compliant AdSense Slot */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdSenseSlot slotId="home-feed-1" format="horizontal" />
      </div>

      {/* ========================================================
          SECTION G: EXPLORE ALL PRODUCTS (Interactive Filter Feed)
      ======================================================== */}
      <RevealOnScroll>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-purple">
                Interactive Discovery
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-plum mt-1">
                Explore All Products
              </h2>
              <p className="text-sm text-brand-muted mt-1">
                Filter by category, highlight, or price range to find items tailored to your needs.
              </p>
            </div>

            <Link
              href="/finds"
              className="text-xs font-bold text-brand-purple hover:text-brand-purpleHover inline-flex items-center gap-1"
            >
              Open Full Search &amp; Filters <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-brand-border shadow-subtle mb-8">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`text-xs font-semibold px-3.5 py-1.5 rounded-full transition-colors shrink-0 ${
                  selectedCategory === 'all'
                    ? 'bg-brand-purple text-white'
                    : 'bg-brand-canvas text-brand-muted hover:bg-brand-lavender/50 hover:text-brand-plum'
                }`}
              >
                All Categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`text-xs font-semibold px-3.5 py-1.5 rounded-full transition-colors shrink-0 ${
                    selectedCategory === cat.slug
                      ? 'bg-brand-purple text-white'
                      : 'bg-brand-canvas text-brand-muted hover:bg-brand-lavender/50 hover:text-brand-plum'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold">
              <select
                value={selectedBadge}
                onChange={(e) => setSelectedBadge(e.target.value as any)}
                aria-label="Filter by highlight"
                className="px-3 py-1.5 rounded-xl bg-brand-canvas border border-brand-border text-brand-plum text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-purple"
              >
                <option value="all">All Finds</option>
                <option value="trending">Trending</option>
                <option value="editors-pick">Editor&apos;s Picks</option>
                <option value="new">New Arrivals</option>
              </select>

              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value as any)}
                aria-label="Filter by price"
                className="px-3 py-1.5 rounded-xl bg-brand-canvas border border-brand-border text-brand-plum text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-purple"
              >
                <option value="all">Any Price</option>
                <option value="under500">Under ₹500</option>
                <option value="under999">Under ₹999</option>
                <option value="above999">Above ₹999</option>
              </select>
            </div>
          </div>

          {filteredDiscovery.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredDiscovery.slice(0, 12).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-3xl border border-brand-border p-8">
              <p className="font-display font-bold text-lg text-brand-plum">
                No products match this filter
              </p>
              <p className="text-xs text-brand-muted mt-1">
                Try resetting the price range or choosing another category.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedBadge('all');
                  setPriceFilter('all');
                }}
                className="mt-4 text-xs font-semibold px-5 py-2.5 rounded-full bg-brand-purple text-white hover:bg-brand-purpleHover transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>
      </RevealOnScroll>

      {/* ========================================================
          SECTION H: PRODUCT GUIDES
      ======================================================== */}
      <RevealOnScroll>
        <section className="bg-brand-blush/35 py-16 border-y border-brand-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-purple flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  The SHREORA Journal
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-plum mt-1">
                  Editorial Product Guides
                </h2>
                <p className="text-sm text-brand-muted mt-1">
                  Original buying guides, workspace breakdowns, and thoughtful product roundups.
                </p>
              </div>

              <Link
                href="/guides"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-purple hover:text-brand-purpleHover transition-colors"
              >
                <span>View All Guides</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {guides.slice(0, 3).map((guide) => (
                <article
                  key={guide.id}
                  className="group flex flex-col bg-white rounded-3xl border border-brand-border overflow-hidden shadow-subtle hover:shadow-cardHover transition-all duration-300"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-brand-canvas">
                    <img
                      src={guide.coverImage}
                      alt={guide.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-full bg-brand-plum/90 text-white backdrop-blur-md">
                        {guide.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-brand-muted mb-2">
                        <span>{guide.readTime}</span>
                        <span>•</span>
                        <span>{guide.publishDate}</span>
                      </div>

                      <Link href={`/guides/${guide.slug}`}>
                        <h3 className="font-display font-bold text-lg text-brand-plum group-hover:text-brand-purple transition-colors leading-snug">
                          {guide.title}
                        </h3>
                      </Link>

                      <p className="mt-2 text-xs text-brand-muted line-clamp-2 leading-relaxed">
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
                        <span className="text-xs font-semibold text-brand-plum">
                          {guide.author.name}
                        </span>
                      </div>

                      <Link
                        href={`/guides/${guide.slug}`}
                        className="text-xs font-bold text-brand-purple group-hover:underline inline-flex items-center gap-1"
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
      </RevealOnScroll>

      {/* ========================================================
          SECTION I: NEWSLETTER
      ======================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <NewsletterBox />
      </div>
    </div>
  );
}
