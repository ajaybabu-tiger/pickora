import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Target, Award, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'About Us — SHREORA',
  description: 'Our mission, testing ethos, and how SHREORA curates high-utility products for modern Indian shoppers. Shop smarter, not harder.',
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="border-b border-brand-border pb-8">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald">
          Our Story &amp; Ethos
        </span>
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-brand-charcoal mt-1">
          About SHREORA
        </h1>
        <p className="text-base sm:text-lg text-brand-charcoal/70 mt-3 leading-relaxed">
          Shop smarter, not harder. We believe the internet does not need more algorithmically generated junk lists. It needs human curation, genuine testing, and brutal honesty.
        </p>
      </div>

      {/* Main Philosophy */}
      <div className="space-y-6 text-sm sm:text-base text-brand-charcoal/85 leading-relaxed">
        <h2 className="font-display font-bold text-2xl text-brand-charcoal">
          Why We Built SHREORA
        </h2>
        <p>
          Online shopping in India has evolved into an overwhelming sea of sponsored placements, counterfeit reviews, and countdown timers designed to induce impulse spending. Finding a reliable, well-designed desk accessory, a thoughtful kitchen tool, or a durable college bag takes hours of sorting through identical white-labeled listings.
        </p>
        <p>
          <strong>SHREORA was born from a simple obsession:</strong> discovering products that solve tangible daily annoyances, work reliably for years, and represent fair value for your money.
        </p>
      </div>

      {/* Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
        <div className="p-6 rounded-3xl bg-brand-white border border-brand-border shadow-subtle space-y-3">
          <div className="w-10 h-10 rounded-xl bg-brand-sage text-brand-charcoal flex items-center justify-center font-bold">
            <Target className="w-5 h-5 text-brand-emerald" />
          </div>
          <h3 className="font-display font-bold text-base text-brand-charcoal">Utility Over Novelty</h3>
          <p className="text-xs text-brand-charcoal/70 leading-relaxed">
            We reject gimmicks that end up in desk drawers. If a product does not noticeably streamline your day, it does not get published.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-brand-white border border-brand-border shadow-subtle space-y-3">
          <div className="w-10 h-10 rounded-xl bg-brand-sage text-brand-charcoal flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5 text-brand-emerald" />
          </div>
          <h3 className="font-display font-bold text-base text-brand-charcoal">Verified Pricing</h3>
          <p className="text-xs text-brand-charcoal/70 leading-relaxed">
            All prices are verified in Indian Rupees (INR) across Amazon India, Flipkart, and authorized merchants. No manufactured discounts.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-brand-white border border-brand-border shadow-subtle space-y-3">
          <div className="w-10 h-10 rounded-xl bg-brand-sage text-brand-charcoal flex items-center justify-center font-bold">
            <Award className="w-5 h-5 text-brand-emerald" />
          </div>
          <h3 className="font-display font-bold text-base text-brand-charcoal">Editorial Independence</h3>
          <p className="text-xs text-brand-charcoal/70 leading-relaxed">
            We never accept paid reviews or brand sponsorships for rankings. Our honest opinions and pros &amp; cons cannot be bought.
          </p>
        </div>
      </div>

      {/* How We Support Ourselves */}
      <div className="p-8 rounded-3xl bg-brand-sage/30 border border-brand-sage space-y-3">
        <h3 className="font-display font-bold text-xl text-brand-charcoal">
          How We Fund Our Research
        </h3>
        <p className="text-xs sm:text-sm text-brand-charcoal/80 leading-relaxed">
          SHREORA participates in affiliate marketing programs, primarily Amazon Associates and Flipkart Affiliate Program. When you click our links and make a purchase, the retailer shares a small percentage with us. This happens at zero extra cost to you. If a recommended product fails to meet expectations and you return it, we earn nothing. This aligns our incentives directly with your long-term satisfaction.
        </p>
        <div className="pt-2">
          <Link
            href="/affiliate-disclosure"
            className="text-xs font-bold text-brand-emerald hover:underline inline-flex items-center gap-1"
          >
            Read our full Affiliate Disclosure <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
