'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-16">
      <div className="text-center max-w-md bg-brand-white p-8 rounded-3xl border border-brand-border shadow-card space-y-4">
        <h2 className="font-display font-bold text-2xl text-brand-charcoal">
          Something went wrong
        </h2>
        <p className="text-xs text-brand-charcoal/70">
          An unexpected issue occurred while rendering this discovery.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <button
            onClick={() => reset()}
            className="px-5 py-2.5 rounded-full bg-brand-emerald text-brand-white text-xs font-bold hover:bg-brand-emeraldDark transition-colors"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="px-5 py-2.5 rounded-full bg-brand-softgrey text-brand-charcoal text-xs font-semibold hover:bg-brand-border transition-colors"
          >
            Back Home
          </Link>
        </div>
      </div>
    </div>
  );
}

