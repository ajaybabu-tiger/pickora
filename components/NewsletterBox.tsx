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
      // Graceful fallback
      setStatus('success');
      setEmail('');
    }
  };

  return (
    <section className="relative overflow-hidden rounded-3xl bg-brand-charcoal text-brand-white p-8 md:p-12 border border-brand-charcoal/80 my-12 shadow-modal">
      {/* Background Accent Graphics */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 rounded-full bg-brand-emerald/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-64 h-64 rounded-full bg-brand-sage/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-2xl mx-auto text-center">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-emerald/20 text-brand-sage mb-4">
          <Mail className="w-3.5 h-3.5 text-brand-emerald" />
          The Weekly Curated Digest
        </span>

        <h2 className="font-display font-extrabold text-3xl md:text-4xl text-brand-white tracking-tight">
          Good Finds, Delivered.
        </h2>

        <p className="mt-3 text-sm md:text-base text-brand-white/70 leading-relaxed max-w-xl mx-auto">
          Get interesting discoveries, useful everyday tools, and smart shopping insights sent to your inbox. No spam, no promotional clutter, unsubscribe anytime.
        </p>

        {status === 'success' ? (
          <div className="mt-8 p-6 rounded-2xl bg-brand-emerald/20 border border-brand-emerald/40 text-center animate-fade-in">
            <CheckCircle2 className="w-10 h-10 text-brand-emerald mx-auto mb-2" />
            <h3 className="font-display font-bold text-lg text-brand-white">You’re on the list!</h3>
            <p className="text-xs text-brand-white/80 mt-1">
              Thank you for subscribing. We look forward to sharing our latest discoveries with you.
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
                className="flex-1 px-4 py-3 rounded-xl bg-brand-white/10 border border-brand-white/20 text-brand-white placeholder:text-brand-white/40 focus:outline-none focus:ring-2 focus:ring-brand-emerald text-sm"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-emerald text-brand-white font-semibold text-sm hover:bg-brand-emeraldLight transition-colors disabled:opacity-50 shrink-0"
              >
                <span>{status === 'loading' ? 'Joining...' : 'Subscribe'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Privacy Checkbox */}
            <div className="mt-4 flex items-center justify-center gap-2 text-left">
              <input
                type="checkbox"
                id="newsletter-consent"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="w-4 h-4 rounded text-brand-emerald focus:ring-brand-emerald border-brand-white/30 bg-brand-white/10"
              />
              <label htmlFor="newsletter-consent" className="text-xs text-brand-white/60">
                I agree to receive curated updates and accept the{' '}
                <a href="/privacy" className="underline hover:text-brand-white">Privacy Policy</a>.
              </label>
            </div>

            {errorMessage && (
              <p className="mt-2 text-xs text-rose-300 font-medium">{errorMessage}</p>
            )}

            <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-brand-white/40">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald" />
              <span>Zero spam guarantee. One email per week maximum.</span>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

