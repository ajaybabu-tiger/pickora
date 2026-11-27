import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { CATEGORIES } from '@/data/categories';

export function Footer() {
  return (
    <footer className="bg-brand-charcoal text-brand-white pt-16 pb-12 border-t border-brand-charcoal/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-brand-white/10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-brand-emerald text-brand-white flex items-center justify-center font-display font-extrabold text-sm">
                PK
              </div>
              <span className="font-display font-extrabold text-xl tracking-tight text-brand-white">
                PICKORA<span className="text-brand-emerald">.</span>
              </span>
            </Link>

            <p className="text-sm text-brand-white/70 leading-relaxed max-w-sm">
              Shop smarter, not harder. A curated discovery platform spotlighting useful everyday items, clever gadgets, and worthwhile lifestyle upgrades for modern Indian shoppers.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 text-xs text-brand-sage font-medium bg-brand-emerald/15 px-3 py-1 rounded-full border border-brand-emerald/20">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald" />
                Verified Pricing &amp; Stores
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-brand-white/60">
                🇮🇳 Optimized for India
              </span>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-display font-bold text-sm text-brand-white uppercase tracking-wider mb-4">
              Categories
            </h4>
            <ul className="space-y-2.5 text-xs text-brand-white/70">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/categories/${cat.slug}`}
                    className="hover:text-brand-emerald transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/categories"
                  className="text-brand-emerald font-semibold hover:underline inline-flex items-center gap-1"
                >
                  All Categories <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Editorial & Guides */}
          <div>
            <h4 className="font-display font-bold text-sm text-brand-white uppercase tracking-wider mb-4">
              Editorial &amp; Guides
            </h4>
            <ul className="space-y-2.5 text-xs text-brand-white/70">
              <li>
                <Link href="/guides" className="hover:text-brand-emerald transition-colors">
                  Product Guides &amp; Reviews
                </Link>
              </li>
              <li>
                <Link href="/collections/under-999" className="hover:text-brand-emerald transition-colors">
                  The Under ₹999 Collection
                </Link>
              </li>
              <li>
                <Link href="/finds?filter=trending" className="hover:text-brand-emerald transition-colors">
                  Trending Discoveries
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-brand-emerald transition-colors">
                  Product Comparison Matrix
                </Link>
              </li>
              <li>
                <Link href="/saved" className="hover:text-brand-emerald transition-colors">
                  Saved Finds (Wishlist)
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust & Legal */}
          <div>
            <h4 className="font-display font-bold text-sm text-brand-white uppercase tracking-wider mb-4">
              Trust &amp; Transparency
            </h4>
            <ul className="space-y-2.5 text-xs text-brand-white/70">
              <li>
                <Link href="/about" className="hover:text-brand-emerald transition-colors">
                  About Pickora
                </Link>
              </li>
              <li>
                <Link href="/editorial-policy" className="hover:text-brand-emerald transition-colors">
                  Editorial Testing Policy
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure" className="hover:text-brand-emerald transition-colors">
                  Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-brand-emerald transition-colors">
                  Privacy Policy (DPDP Ready)
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-brand-emerald transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-emerald transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Affiliate Disclosure Banner */}
        <div className="py-6 border-b border-brand-white/10 text-xs text-brand-white/60 leading-relaxed">
          <p>
            <strong className="text-brand-white/80">Affiliate Disclosure:</strong> Pickora is an independent editorial discovery platform. When you click our links to external retailers such as Amazon India or Flipkart and make a purchase, we may earn an affiliate commission at zero additional cost to you. We only recommend products our editorial team considers genuinely useful. Verified prices and availability are subject to merchant updates.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-brand-white/50 gap-4">
          <p>© {new Date().getFullYear()} Pickora. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-brand-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-brand-white transition-colors">Terms</Link>
            <Link href="/editorial-policy" className="hover:text-brand-white transition-colors">Editorial</Link>
            <Link href="/admin" className="text-brand-emerald hover:underline">Admin Login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
