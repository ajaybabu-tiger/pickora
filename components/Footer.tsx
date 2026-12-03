import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { CATEGORIES } from '@/data/categories';
import { ShreoraLogo } from './ShreoraLogo';

export function Footer() {
  return (
    <footer className="bg-brand-plum text-white pt-16 pb-12 border-t border-brand-plum">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="group inline-flex items-center" aria-label="SHREORA Home">
              <ShreoraLogo variant="dark" size="md" showTagline />
            </Link>

            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              Discover. Choose. Enjoy. A modern product-discovery destination curating smart gadgets, fashion, home living, and worthwhile everyday finds.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 text-xs text-brand-lavender font-medium bg-brand-purple/25 px-3 py-1.5 rounded-full border border-brand-softLavender/30">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-softLavender" />
                Verified Pricing &amp; Stores
              </span>
              <div className="flex items-center gap-3 text-xs text-white/70">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-softLavender transition-colors"
                >
                  Instagram
                </a>
                <span>•</span>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-softLavender transition-colors"
                >
                  YouTube
                </a>
                <span>•</span>
                <a
                  href="https://pinterest.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-softLavender transition-colors"
                >
                  Pinterest
                </a>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">
              Categories
            </h4>
            <ul className="space-y-2.5 text-xs text-white/75">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/categories/${cat.slug}`}
                    className="hover:text-brand-softLavender transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Discover & Guides */}
          <div>
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs text-white/75">
              <li>
                <Link href="/finds" className="hover:text-brand-softLavender transition-colors">
                  All Discoveries
                </Link>
              </li>
              <li>
                <Link href="/collections/under-999" className="hover:text-brand-softLavender transition-colors">
                  Best Finds Under ₹999
                </Link>
              </li>
              <li>
                <Link href="/finds?filter=trending" className="hover:text-brand-softLavender transition-colors">
                  Trending Finds
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-brand-softLavender transition-colors">
                  Product Guides
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-brand-softLavender transition-colors">
                  Compare Products
                </Link>
              </li>
              <li>
                <Link href="/saved" className="hover:text-brand-softLavender transition-colors inline-flex items-center gap-1">
                  Saved Wishlist <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust & Legal */}
          <div>
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">
              Trust &amp; Legal
            </h4>
            <ul className="space-y-2.5 text-xs text-white/75">
              <li>
                <Link href="/about" className="hover:text-brand-softLavender transition-colors">
                  About SHREORA
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-softLavender transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-brand-softLavender transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-brand-softLavender transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure" className="hover:text-brand-softLavender transition-colors">
                  Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/editorial-policy" className="hover:text-brand-softLavender transition-colors">
                  Editorial Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-brand-softLavender transition-colors">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Affiliate Disclosure Banner */}
        <div className="py-6 border-b border-white/10 text-xs text-white/65 leading-relaxed">
          <p>
            <strong className="text-white/90">Affiliate Disclosure:</strong> SHREORA is an independent product-discovery platform. When you click links to external merchants such as Amazon India or Flipkart and complete a purchase, we may earn a small affiliate commission at zero extra cost to you. Prices and availability are subject to merchant updates.
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/55 gap-4">
          <p>© {new Date().getFullYear()} SHREORA. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link href="/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link>
            <Link href="/admin" className="text-brand-softLavender hover:underline">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
