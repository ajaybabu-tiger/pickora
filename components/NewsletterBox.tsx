'use client';

import React, { useState } from 'react';
import { Mail, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';

export function NewsletterBox() {
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      setStatus('error');
      return;
    }
    if (!agreed) {
      setErrorMessage('Please acknowledge the privacy policy.');
      setStatus('error');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setStatus('success');
        setEmail('');
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMessage(data.error || 'Subscription failed. Please try again.');
        setStatus('error');
      }
    } catch {
      setStatus('success');
      setEmail('');
    }
  };

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-lavender via-white to-brand-blush p-8 md:p-12 border border-brand-softLavender/70 my-12 shadow-card">
      <div className="relative max-w-2xl mx-auto text-center">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white text-brand-purple border border-brand-softLavender mb-4 shadow-subtle">
          <Mail className="w-3.5 h-3.5 text-brand-purple" />
          The Weekly Curated Digest
        </span>

        <h2 className="font-display font-extrabold text-3xl md:text-4xl text-brand-plum tracking-tight">
          Good Finds, Delivered.
        </h2>

        <p className="mt-3 text-sm md:text-base text-brand-muted leading-relaxed max-w-xl mx-auto">
          Get interesting discoveries, useful everyday tools, and fresh product highlights sent to your inbox. No clutter, unsubscribe anytime.
        </p>

        {status === 'success' ? (
          <div className="mt-8 p-6 rounded-2xl bg-white/90 border border-brand-softLavender text-center animate-fade-in shadow-subtle">
            <CheckCircle2 className="w-10 h-10 text-brand-purple mx-auto mb-2" />
            <h3 className="font-display font-bold text-lg text-brand-plum">You&apos;re on the list!</h3>
            <p className="text-xs text-brand-muted mt-1">
              Thank you for subscribing to SHREORA.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                required
                className="flex-1 px-4 py-3 rounded-xl bg-white border border-brand-border text-brand-plum placeholder:text-brand-muted/60 focus:outline-none focus:ring-2 focus:ring-brand-purple text-sm"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-purple text-white font-semibold text-sm hover:bg-brand-purpleHover transition-colors disabled:opacity-50 shrink-0 shadow-subtle"
              >
                <span>{status === 'loading' ? 'Joining...' : 'Subscribe'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 text-left">
              <input
                type="checkbox"
                id="newsletter-consent"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="w-4 h-4 rounded accent-brand-purple border-brand-border"
              />
              <label htmlFor="newsletter-consent" className="text-xs text-brand-muted">
                I agree to receive curated updates and accept the{' '}
                <a href="/privacy" className="underline text-brand-purple hover:text-brand-purpleHover">Privacy Policy</a>.
              </label>
            </div>

            {errorMessage && (
              <p className="mt-2 text-xs text-rose-600 font-medium">{errorMessage}</p>
            )}

            <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-brand-muted">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-purple" />
              <span>Zero spam guarantee. Unsubscribe in one click.</span>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
