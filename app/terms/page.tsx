import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Terms of Service — SHREORA',
  description: 'Terms and conditions governing the use of SHREORA platform and services. Shop smarter, not harder.',
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="border-b border-brand-border pb-8">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald">
          Terms &amp; Conditions
        </span>
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-brand-charcoal mt-1">
          Terms of Service
        </h1>
        <p className="text-base text-brand-charcoal/70 mt-2">
          Effective Date: November 2026. By accessing SHREORA, you agree to these terms.
        </p>
      </div>

      <div className="space-y-8 text-sm text-brand-charcoal/85 leading-relaxed">
        <section className="space-y-3">
          <h2 className="font-display font-bold text-2xl text-brand-charcoal">
            1. Nature of the Platform
          </h2>
          <p>
            SHREORA is an editorial product discovery and curation platform. <strong>SHREORA does not sell, ship, inventory, or directly process payments for any products listed on this website.</strong> All purchases take place directly on third-party merchant platforms (such as Amazon India or Flipkart).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-bold text-2xl text-brand-charcoal">
            2. Pricing &amp; Availability Disclaimer
          </h2>
          <p>
            We strive to verify and update pricing, availability, and merchant details periodically. However, prices and product availability on merchant sites fluctuate rapidly without prior notice. The price displayed on the merchant&apos;s checkout page at the time of your purchase is the final price applicable to your transaction.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-bold text-2xl text-brand-charcoal">
            3. Intellectual Property
          </h2>
          <p>
            All original editorial articles, product evaluations, curation selections, and layout design on SHREORA are protected under Indian and international copyright laws. Unauthorized reproduction or scraping of content is prohibited.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-bold text-2xl text-brand-charcoal">
            4. Limitation of Liability
          </h2>
          <p>
            SHREORA shall not be liable for any dispute, defect, delivery delay, or warranty claim arising between you and an external merchant. Warranty and return claims must be handled directly with the merchant where the product was purchased.
          </p>
        </section>
      </div>
    </div>
  );
}
