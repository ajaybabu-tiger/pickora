import React from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Editorial Policy — PICKORA',
  description: 'How PICKORA selects, verifies, tests, and evaluates products for Indian consumers. Shop smarter, not harder.',
};

export default function EditorialPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="border-b border-brand-border pb-8">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4" />
          Integrity &amp; Standards
        </span>
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-brand-charcoal mt-1">
          Editorial &amp; Testing Policy
        </h1>
        <p className="text-base text-brand-charcoal/70 mt-2">
          Last revised: November 2026. PICKORA operates under strict guidelines of transparency, independence, and consumer advocacy.
        </p>
      </div>

      <div className="space-y-8 text-sm text-brand-charcoal/85 leading-relaxed">
        <section className="space-y-3">
          <h2 className="font-display font-bold text-2xl text-brand-charcoal">
            1. Core Editorial Philosophy
          </h2>
          <p>
            PICKORA was created to counter the growing volume of deceptive affiliate roundups and algorithmic product lists. Our editorial recommendations are chosen exclusively based on real-world utility, durable build quality, and honest price-to-performance value.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-bold text-2xl text-brand-charcoal">
            2. The 4-Stage Product Evaluation Process
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-5 rounded-2xl bg-brand-white border border-brand-border">
              <h3 className="font-bold text-brand-charcoal text-xs uppercase tracking-wider mb-1 text-brand-emerald">
                Stage 1: Problem-Solving Utility
              </h3>
              <p className="text-xs text-brand-charcoal/70">
                Does this product eliminate a recurring friction point? If an item is merely aesthetic or gimmicky without practical longevity, it is disqualified.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-brand-white border border-brand-border">
              <h3 className="font-bold text-brand-charcoal text-xs uppercase tracking-wider mb-1 text-brand-emerald">
                Stage 2: Material &amp; Construction Audit
              </h3>
              <p className="text-xs text-brand-charcoal/70">
                We inspect hinge durability, cable strain relief, food-grade certifications (where applicable), and long-term wear resistance.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-brand-white border border-brand-border">
              <h3 className="font-bold text-brand-charcoal text-xs uppercase tracking-wider mb-1 text-brand-emerald">
                Stage 3: Indian Market Pricing Check
              </h3>
              <p className="text-xs text-brand-charcoal/70">
                Prices in India often fluctuate wildly. We track historical pricing data to verify whether a discount is authentic or manufactured before featuring.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-brand-white border border-brand-border">
              <h3 className="font-bold text-brand-charcoal text-xs uppercase tracking-wider mb-1 text-brand-emerald">
                Stage 4: Mandatory Trade-Offs (Cons)
              </h3>
              <p className="text-xs text-brand-charcoal/70">
                Every single product has limitations. Our editorial rule requires documenting genuine disadvantages and who should NOT buy the product.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-bold text-2xl text-brand-charcoal">
            3. Strict Anti-Pay-for-Play Guarantee
          </h2>
          <p>
            Brands and manufacturers cannot buy editorial coverage on PICKORA. We do not accept sponsored product placements, paid positive reviews, or requests to modify our honest assessment of a product&apos;s drawbacks.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-bold text-2xl text-brand-charcoal">
            4. Corrections &amp; Price Updates
          </h2>
          <p>
            Because online merchant pricing and stock change continuously, we re-verify product links periodically. If you notice a price discrepancy or discontinued item, please notify our team at <a href="mailto:editor@pickora.in" className="text-brand-emerald underline">editor@pickora.in</a> and we will verify within 48 hours.
          </p>
        </section>
      </div>
    </div>
  );
}
