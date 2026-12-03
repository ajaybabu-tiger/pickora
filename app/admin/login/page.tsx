'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Lock, Mail, ArrowLeft, Loader2, ShieldCheck } from 'lucide-react';
import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabaseClient';
import { ShreoraIcon, ShreoraLogo } from '@/components/ShreoraLogo';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [checkingSession, setCheckingSession] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Clear any legacy non-Supabase passkey flags so RLS always runs with a real JWT
    if (typeof window !== 'undefined') {
      localStorage.removeItem('pickora_admin_token');
      localStorage.removeItem('pickora_admin_email');
      sessionStorage.removeItem('pickora_admin_token');
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      setCheckingSession(false);
      return;
    }

    let cancelled = false;
    supabase.auth
      .getUser()
      .then(({ data }) => {
        if (!cancelled && data?.user) {
          router.replace('/admin');
        } else if (!cancelled) {
          setCheckingSession(false);
        }
      })
      .catch(() => {
        if (!cancelled) setCheckingSession(false);
      });

    return () => {
      cancelled = true;
    };
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);

    const supabase = getSupabaseClient();
    if (!supabase || !isSupabaseConfigured) {
      setError('Supabase is not configured. Check NEXT_PUBLIC_SUPABASE_URL and anon/publishable key in .env.local.');
      return;
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setError('Please enter both your Supabase administrator email address and password.');
      return;
    }

    setSubmitting(true);
    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });

      if (signInError || !data?.session) {
        setError(signInError?.message || 'Invalid Supabase login credentials.');
        setSubmitting(false);
        return;
      }

      router.replace('/admin');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in right now.');
      setSubmitting(false);
    }
  };

  if (checkingSession) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="flex flex-col items-center gap-3 text-sm text-brand-charcoal/70 font-medium">
          <ShreoraIcon size={36} decorative className="animate-pulse" />
          <div className="flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-brand-emerald" />
            <span>Verifying SHREORA admin session...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-charcoal/60 hover:text-brand-charcoal transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to SHREORA
        </Link>

        <div className="bg-brand-white rounded-3xl border border-brand-border p-8 shadow-card space-y-6">
          <div className="text-center space-y-3">
            <div className="flex justify-center">
              <ShreoraLogo variant="light" size="md" />
            </div>
            <h1 className="font-display font-extrabold text-2xl text-brand-charcoal">
              Admin Sign In
            </h1>
            <p className="text-xs text-brand-charcoal/60">
              Sign in with your Supabase Auth administrator account to publish products and upload images.
            </p>
          </div>

          {!isSupabaseConfigured && (
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
              Supabase environment variables are missing. Configure <code className="font-mono">.env.local</code> first.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-semibold text-brand-charcoal/80 mb-1.5">
                Supabase Admin Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-brand-charcoal/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@yourdomain.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-brand-offwhite border border-brand-border text-sm text-brand-charcoal focus:outline-none focus:ring-2 focus:ring-brand-emerald"
                />
              </div>
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs font-semibold text-brand-charcoal/80 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-brand-charcoal/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your Supabase password"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-brand-offwhite border border-brand-border text-sm text-brand-charcoal focus:outline-none focus:ring-2 focus:ring-brand-emerald"
                />
              </div>
            </div>

            {error && (
              <div role="alert" className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || !isSupabaseConfigured}
              className="w-full py-3 rounded-xl bg-brand-charcoal text-brand-white text-sm font-bold hover:bg-brand-emerald transition-colors shadow-subtle disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <span>Sign In to Dashboard</span>
              )}
            </button>
          </form>

          <div className="p-3.5 rounded-xl bg-brand-offwhite border border-brand-border text-[11px] text-brand-charcoal/65 space-y-1">
            <div className="flex items-center gap-1.5 font-semibold text-brand-charcoal/80">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald shrink-0" />
              <span>Authenticated via Supabase Auth (RLS Enforced)</span>
            </div>
            <p className="leading-relaxed">
              Manage admin users in your Supabase Dashboard under Authentication → Users.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
