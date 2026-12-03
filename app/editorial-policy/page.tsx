import React from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Editorial Policy — SHREORA',
  description: 'How SHREORA curates, organizes, verifies pricing, and presents product discoveries transparently. Discover. Choose. Enjoy.',
};

export default function EditorialPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="rounded-3xl bg-gradient-to-r from-brand-lavender/80 via-white to-brand-blush/70 border border-brand-border p-8 shadow-subtle">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-purple flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4" />
          Integrity &amp; Transparency
        </span>
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-brand-plum mt-1">
          Editorial Policy
        </h1>
        <p className="text-base text-brand-muted mt-2">
          SHREORA operates on principles of honest curation, clear affiliate disclosure, and accurate product presentation.
        </p>
      </div>

      <div className="space-y-8 text-sm text-brand-plum/85 leading-relaxed">
        <section className="space-y-3">
          <h2 className="font-display font-bold text-2xl text-brand-plum">
            1. Selection Standards
          </h2>
          <p>
            Products featured on SHREORA are curated based on everyday usefulness, aesthetic appeal, clear product specifications, and price accessibility across trusted Indian online storefronts.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-bold text-2xl text-brand-plum">
            2. Accuracy &amp; Honest Presentation
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-5 rounded-2xl bg-white border border-brand-border shadow-subtle">
              <h3 className="font-bold text-xs uppercase tracking-wider mb-1 text-brand-purple">
                No Fabricated Ratings
              </h3>
              <p className="text-xs text-brand-muted">
                Star ratings, review counts, and original prices are displayed only when recorded and verified from merchant listings.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-brand-border shadow-subtle">
              <h3 className="font-bold text-xs uppercase tracking-wider mb-1 text-brand-purple">
                No Exaggerated Testing Claims
              </h3>
              <p className="text-xs text-brand-muted">
                SHREORA curates and evaluates product information transparently without falsely claiming hands-on laboratory testing unless explicitly stated.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-brand-border shadow-subtle">
              <h3 className="font-bold text-xs uppercase tracking-wider mb-1 text-brand-purple">
                Balanced Context
              </h3>
              <p className="text-xs text-brand-muted">
                Where helpful, listings highlight both advantages and practical considerations so visitors can make informed decisions.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-brand-border shadow-subtle">
              <h3 className="font-bold text-xs uppercase tracking-wider mb-1 text-brand-purple">
                Clear Disclosures
              </h3>
              <p className="text-xs text-brand-muted">
                Affiliate relationships never compromise our selection criteria, and outbound shopping links are marked clearly.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-bold text-2xl text-brand-plum">
            3. Corrections &amp; Updates
          </h2>
          <p>
            Online prices and merchant stock change frequently. If you spot outdated pricing or an unavailable item, please reach out via our{' '}
            <Link href="/contact" className="text-brand-purple underline font-semibold">
              Contact page
            </Link>{' '}
            or email{' '}
            <a href="mailto:editor@shreora.in" className="text-brand-purple underline font-semibold">
              editor@shreora.in
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
}
