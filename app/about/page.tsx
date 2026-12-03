import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Target, Sparkles, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'About Us — SHREORA',
  description: 'Discover. Choose. Enjoy. Learn how SHREORA curates useful gadgets, fashion, home living, and everyday finds.',
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="rounded-3xl bg-gradient-to-br from-brand-lavender via-white to-brand-blush border border-brand-border p-8 sm:p-10 shadow-subtle">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-purple">
          Our Story &amp; Purpose
        </span>
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-brand-plum mt-1">
          About SHREORA
        </h1>
        <p className="text-base sm:text-lg text-brand-muted mt-3 leading-relaxed">
          Discover. Choose. Enjoy. SHREORA is a curated product-discovery platform built to help you find useful, interesting, and worthwhile everyday products without sifting through endless clutter.
        </p>
      </div>

      <div className="space-y-6 text-sm sm:text-base text-brand-plum/85 leading-relaxed">
        <h2 className="font-display font-bold text-2xl text-brand-plum">
          Why We Built SHREORA
        </h2>
        <p>
          Online marketplaces offer millions of listings, yet finding a genuinely helpful desk accessory, thoughtful home accent, or practical travel essential takes far too much time. SHREORA organizes noteworthy products across Gadgets &amp; Technology, Fashion &amp; Accessories, Home &amp; Living, Lifestyle, Beauty &amp; Personal Care, and Everyday Essentials.
        </p>
        <p>
          <strong>Our approach is straightforward:</strong> highlight products with clear practical appeal, display verified retail pricing when available, and link directly to trusted storefronts.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-white border border-brand-border shadow-subtle space-y-3">
          <div className="w-10 h-10 rounded-xl bg-brand-lavender text-brand-purple flex items-center justify-center">
            <Target className="w-5 h-5" />
          </div>
          <h3 className="font-display font-bold text-base text-brand-plum">Thoughtful Curation</h3>
          <p className="text-xs text-brand-muted leading-relaxed">
            Every listing focuses on clarity—what the product does, who it suits best, and key details before you click through.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white border border-brand-border shadow-subtle space-y-3">
          <div className="w-10 h-10 rounded-xl bg-brand-blush text-brand-purple flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-display font-bold text-base text-brand-plum">Transparent Pricing</h3>
          <p className="text-xs text-brand-muted leading-relaxed">
            Prices are recorded in Indian Rupees (INR) with a last-verified date, alongside clear original-price comparisons only when available.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white border border-brand-border shadow-subtle space-y-3">
          <div className="w-10 h-10 rounded-xl bg-brand-lavender text-brand-purple flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="font-display font-bold text-base text-brand-plum">Honest Context</h3>
          <p className="text-xs text-brand-muted leading-relaxed">
            We avoid inflated ratings, fabricated claims, and pushy countdown timers so you can decide at your own pace.
          </p>
        </div>
      </div>

      <div className="p-8 rounded-3xl bg-brand-lavender/60 border border-brand-softLavender space-y-3">
        <h3 className="font-display font-bold text-xl text-brand-plum">
          How SHREORA Is Supported
        </h3>
        <p className="text-xs sm:text-sm text-brand-plum/85 leading-relaxed">
          SHREORA participates in affiliate programs including Amazon Associates and Flipkart. When you follow a link to a merchant store and make a purchase, we may earn a small referral commission at no extra cost to you.
        </p>
        <div className="pt-2">
          <Link
            href="/affiliate-disclosure"
            className="text-xs font-bold text-brand-purple hover:underline inline-flex items-center gap-1"
          >
            Read our Affiliate Disclosure <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
