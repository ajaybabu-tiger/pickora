import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Info, Check } from 'lucide-react';

export const metadata = {
  title: 'Affiliate Disclosure — SHREORA',
  description: 'Full disclosure regarding affiliate links and commissions, in compliance with ASCI and FTC regulations. Shop smarter, not harder.',
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="border-b border-brand-border pb-8">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4" />
          Transparency Commitment
        </span>
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-brand-charcoal mt-1">
          Affiliate Disclosure
        </h1>
        <p className="text-base text-brand-charcoal/70 mt-2">
          Compliant with the Advertising Standards Council of India (ASCI) guidelines and FTC 16 CFR Part 255.
        </p>
      </div>

      <div className="space-y-8 text-sm text-brand-charcoal/85 leading-relaxed">
        <div className="p-6 rounded-3xl bg-brand-sage/40 border border-brand-sage space-y-3">
          <h3 className="font-display font-bold text-lg text-brand-charcoal flex items-center gap-2">
            <Info className="w-5 h-5 text-brand-emerald" />
            Plain English Summary
          </h3>
          <p className="text-xs sm:text-sm text-brand-charcoal/80 leading-relaxed">
            SHREORA is free to use. When you click our links to external retailers like Amazon India or Flipkart and complete a purchase, we may receive a small referral commission. <strong>This never increases the price you pay.</strong> You pay the exact same price whether you use our links or navigate directly.
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="font-display font-bold text-2xl text-brand-charcoal">
            1. Amazon Associates Disclosure
          </h2>
          <p>
            SHREORA is a participant in the Amazon Associates Programme, an affiliate advertising programme designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.in. As an Amazon Associate, we earn from qualifying purchases.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-bold text-2xl text-brand-charcoal">
            2. Other Retailer Affiliate Partnerships
          </h2>
          <p>
            In addition to Amazon India, we partner with affiliate networks powering Flipkart, Myntra, Tata CLiQ, and select direct-to-consumer brand storefronts in India. Every external link that leads to a shopping destination is marked with standard <code className="bg-brand-softgrey px-1 rounded font-mono text-xs">rel=&quot;noopener noreferrer sponsored&quot;</code> tags to ensure compliance with web standards.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-bold text-2xl text-brand-charcoal">
            3. How Affiliate Links Influence (and DO NOT Influence) Our Editorial Picks
          </h2>
          <p>
            Our writers, researchers, and editors curate products based on utility, ergonomics, and value. <strong>The existence or absence of an affiliate program does not determine whether a product gets featured.</strong> We frequently feature items where we receive zero commission simply because they are the best solution available for our readers.
          </p>
          <div className="space-y-2 pt-2">
            <div className="flex items-start gap-2 text-xs">
              <Check className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
              <span>We never accept payment to place a product in a top ranking.</span>
            </div>
            <div className="flex items-start gap-2 text-xs">
              <Check className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
              <span>We never inflate ratings or omit genuine product disadvantages.</span>
            </div>
            <div className="flex items-start gap-2 text-xs">
              <Check className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
              <span>If you return a product you bought through our link, we earn no commission.</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
