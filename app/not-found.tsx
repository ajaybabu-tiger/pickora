import Link from 'next/link';
import { ArrowLeft, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-16">
      <div className="text-center max-w-md bg-brand-white p-8 rounded-3xl border border-brand-border shadow-card space-y-4">
        <div className="w-14 h-14 rounded-full bg-brand-sage text-brand-emerald flex items-center justify-center mx-auto">
          <Search className="w-7 h-7" />
        </div>
        <h1 className="font-display font-extrabold text-3xl text-brand-charcoal">
          Discovery Not Found
        </h1>
        <p className="text-xs text-brand-charcoal/70 leading-relaxed">
          The product, guide, or aisle you are looking for may have moved or been updated.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-brand-charcoal text-brand-white text-xs font-semibold hover:bg-brand-emerald transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}

