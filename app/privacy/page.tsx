import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy — PICKORA',
  description: 'How PICKORA collects, uses, and safeguards your data in compliance with the DPDP Act 2023. Shop smarter, not harder.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="border-b border-brand-border pb-8">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald">
          Legal &amp; Data Protection
        </span>
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-brand-charcoal mt-1">
          Privacy Policy
        </h1>
        <p className="text-base text-brand-charcoal/70 mt-2">
          Effective Date: November 2026. PICKORA respects your privacy and complies with India’s Digital Personal Data Protection (DPDP) Act, 2023.
        </p>
      </div>

      <div className="space-y-8 text-sm text-brand-charcoal/85 leading-relaxed">
        <section className="space-y-3">
          <h2 className="font-display font-bold text-2xl text-brand-charcoal">
            1. Information We Collect
          </h2>
          <p>
            PICKORA operates on a privacy-first principle. We do not require visitors to register for accounts to browse finds, save items to wishlists, or use our comparison matrix.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-xs">
            <li>
              <strong>Information you provide voluntarily:</strong> Your email address when you voluntarily subscribe to our newsletter digest or send us a message via our contact form.
            </li>
            <li>
              <strong>Locally Stored Preferences:</strong> Your saved products (Wishlist), recently viewed items, and product comparison selections are stored purely on your local web browser storage (localStorage) and are not synced to our servers without explicit user authentication.
            </li>
            <li>
              <strong>Standard Server Logs:</strong> Anonymized technical data such as browser type, device category, referring URL, and page request timestamps to ensure site security and diagnose technical problems.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-bold text-2xl text-brand-charcoal">
            2. Third-Party Links &amp; Affiliate Cookies
          </h2>
          <p>
            When you click on an external link to a shopping platform (such as Amazon India or Flipkart), you will be redirected to that merchant&apos;s website. Those third-party platforms may place their own cookies to track referring sales for affiliate attribution purposes. These cookies are governed by the respective retailer&apos;s privacy policies.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-bold text-2xl text-brand-charcoal">
            3. Google AdSense &amp; Advertising
          </h2>
          <p>
            PICKORA may display advertising through Google AdSense. Google uses cookies (including the DoubleClick cookie) to serve relevant advertisements based on a user’s prior visits to this website or other websites on the internet. You can opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-brand-emerald underline">Google Ads Settings</a>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-bold text-2xl text-brand-charcoal">
            4. Data Retention &amp; Your Rights
          </h2>
          <p>
            If you subscribe to our newsletter, you may unsubscribe at any time using the one-click unsubscribe link at the bottom of any email. You may also request deletion of any contact correspondence by emailing <a href="mailto:privacy@pickora.in" className="text-brand-emerald underline">privacy@pickora.in</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
