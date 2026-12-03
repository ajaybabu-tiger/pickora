import React from 'react';
import Link from 'next/link';
import { AlertCircle, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Disclaimer — SHREORA',
  description: 'General product, pricing, merchant, and affiliate disclaimer for SHREORA. Discover. Choose. Enjoy.',
};

export default function DisclaimerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="rounded-3xl bg-gradient-to-r from-brand-lavender/80 via-white to-brand-blush/70 border border-brand-border p-8 shadow-subtle">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-purple flex items-center gap-1.5">
          <AlertCircle className="w-4 h-4" />
          Transparency Notice
        </span>
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-brand-plum mt-1">
          Disclaimer
        </h1>
        <p className="text-base text-brand-muted mt-2">
          Important information regarding product listings, pricing accuracy, and third-party merchants on SHREORA.
        </p>
      </div>

      <div className="space-y-8 text-sm text-brand-plum/85 leading-relaxed">
        <section className="space-y-3">
          <h2 className="font-display font-bold text-2xl text-brand-plum">
            1. Informational Purpose Only
          </h2>
          <p>
            All content published on SHREORA is provided for general product discovery and informational purposes. While we aim to keep descriptions, categories, and links accurate, we make no warranties regarding completeness, reliability, or suitability for your specific needs.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-bold text-2xl text-brand-plum">
            2. Pricing &amp; Availability
          </h2>
          <p>
            Product prices, discounts, ratings, and stock availability on third-party stores (such as Amazon India, Flipkart, or brand websites) change frequently without notice. The final price and terms displayed on the merchant&apos;s website at checkout always govern your purchase.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-bold text-2xl text-brand-plum">
            3. Third-Party Stores &amp; Purchases
          </h2>
          <p>
            SHREORA does not directly sell, manufacture, warehouse, or ship products. Any purchase, delivery, return, refund, or warranty claim is strictly between you and the external retailer from which you purchase the item.
          </p>
        </section>

        <section className="p-6 rounded-3xl bg-brand-blush/45 border border-brand-border space-y-2">
          <div className="flex items-center gap-2 font-display font-bold text-brand-plum">
            <ShieldCheck className="w-5 h-5 text-brand-purple" />
            <span>Affiliate Relationships</span>
          </div>
          <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
            Some links on SHREORA are affiliate links. Clicking them and making a qualifying purchase may earn SHREORA a small commission at no additional cost to you. See our{' '}
            <Link href="/affiliate-disclosure" className="text-brand-purple underline font-semibold">
              Affiliate Disclosure
            </Link>{' '}
            for complete details.
          </p>
        </section>
      </div>
    </div>
  );
}
