'use client';

import React from 'react';

interface AdSenseSlotProps {
  slotId?: string;
  format?: 'horizontal' | 'rectangle' | 'in-feed';
  className?: string;
  // By default kept disabled / preview placeholder until AdSense approval is granted
  enabled?: boolean;
}

export function AdSenseSlot({
  slotId = '0000000000',
  format = 'horizontal',
  className = '',
  enabled = false,
}: AdSenseSlotProps) {
  // If not enabled, render a compliant editorial placeholder or nothing in production
  if (!enabled) {
    return (
      <div
        className={`w-full my-6 p-4 rounded-xl border border-dashed border-brand-border bg-brand-offwhite/50 text-center ${className}`}
        aria-hidden="true"
      >
        <span className="text-[10px] uppercase font-bold tracking-widest text-brand-charcoal/40 block mb-1">
          Advertisement / Sponsored Placement
        </span>
        <p className="text-xs text-brand-charcoal/40">
          Ad space reserved for Google AdSense integration upon review approval.
        </p>
      </div>
    );
  }

  return (
    <div className={`w-full my-6 text-center overflow-hidden ${className}`}>
      <span className="text-[10px] uppercase font-bold tracking-widest text-brand-charcoal/40 block mb-1">
        Advertisement
      </span>
      {/* Google AdSense container */}
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || 'ca-pub-0000000000000000'}
        data-ad-slot={slotId}
        data-ad-format={format === 'horizontal' ? 'auto' : format === 'rectangle' ? 'rectangle' : 'fluid'}
        data-full-width-responsive="true"
      />
    </div>
  );
}

