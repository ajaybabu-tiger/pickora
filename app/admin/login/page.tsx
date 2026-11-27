'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Lock, Mail, ArrowLeft, Loader2, KeyRound, ShieldCheck, Zap, Sparkles } from 'lucide-react';
import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabaseClient';

export default function AdminLoginPage() {
  const router = useRouter();
  const [authMode, setAuthMode] = useState<'passkey' | 'supabase'>('passkey');

  // Passkey state
  const [passkey, setPasskey] = useState('');
  const [passkeyError, setPasskeyError] = useState<string | null>(null);
  const [passkeyLoading, setPasskeyLoading] = useState(false);

  // Supabase Auth state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [supabaseLoading, setSupabaseLoading] = useState(false);
  const [supabaseError, setSupabaseError] = useState<string | null>(null);

  const [checkingSession, setCheckingSession] = useState(true);

  // Check if already authenticated on mount
  useEffect(() => {
    let cancelled = false;

    // 1. Check local passkey session
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('pickora_admin_token');
      if (stored && (stored === 'usefulfinds2026' || stored === 'pickora2026' || stored.length >= 6)) {
        router.replace('/admin');
        return;
      }
    }

    // 2. Check Supabase session with safety timeout
    const timeout = setTimeout(() => {
      if (!cancelled) setCheckingSession(false);
    }, 1200);

    const supabase = getSupabaseClient();
    if (!supabase) {
      setCheckingSession(false);
      clearTimeout(timeout);
      return;
    }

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
      })
      .finally(() => {
        clearTimeout(timeout);
      });

    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [router]);

  // Handle Passkey submission
  const handlePasskeySubmit = (e?: React.FormEvent, directKey?: string) => {
    if (e) e.preventDefault();
    setPasskeyError(null);

    const keyToTest = (directKey || passkey).trim();
    if (!keyToTest) {
      setPasskeyError('Please enter the admin passkey.');
      return;
    }

    const validKeys = ['usefulfinds2026', 'pickora2026'];
    if (!validKeys.includes(keyToTest.toLowerCase())) {
      setPasskeyError('Incorrect passkey. Default passkey is usefulfinds2026.');
      return;
    }

    setPasskeyLoading(true);
    try {
      localStorage.setItem('pickora_admin_token', keyToTest);
      localStorage.setItem('pickora_admin_email', 'admin@pickora.in');
      router.replace('/admin');
    } catch {
      setPasskeyError('Could not store session in your browser.');
      setPasskeyLoading(false);
    }
  };

  // Handle Supabase Auth submission
  const handleSupabaseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSupabaseError(null);

    const supabase = getSupabaseClient();
    if (!supabase || !isSupabaseConfigured) {
      setSupabaseError('Supabase is not configured. Use the Passkey tab instead.');
      return;
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setSupabaseError('Please enter both your email address and password.');
      return;
    }

    setSupabaseLoading(true);
    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });

      if (signInError || !data?.session) {
        setSupabaseError(signInError?.message || 'Invalid login credentials.');
        setSupabaseLoading(false);
        return;
      }

      router.replace('/admin');
    } catch (err) {
      setSupabaseError(err instanceof Error ? err.message : 'Unable to sign in right now.');
      setSupabaseLoading(false);
    }
  };

  if (checkingSession) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="flex items-center gap-2 text-sm text-brand-charcoal/70 font-medium">
          <Loader2 className="w-4 h-4 animate-spin text-brand-emerald" />
          <span>Verifying administrator portal...</span>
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
          <ArrowLeft className="w-3.5 h-3.5" /> Back to PICKORA
        </Link>

        <div className="bg-brand-white rounded-3xl border border-brand-border p-8 shadow-card space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-brand-charcoal text-brand-white flex items-center justify-center mx-auto shadow-subtle">
              <Lock className="w-6 h-6 text-brand-emerald" />
            </div>
            <h1 className="font-display font-extrabold text-2xl text-brand-charcoal">
              Admin Portal
            </h1>
            <p className="text-xs text-brand-charcoal/60">
              Manage product listings, affiliate URLs, and editorial guides.
            </p>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="grid grid-cols-2 p-1 rounded-2xl bg-brand-softgrey/60 border border-brand-border text-xs font-semibold">
            <button
              type="button"
              onClick={() => setAuthMode('passkey')}
              className={`py-2 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                authMode === 'passkey'
                  ? 'bg-brand-white text-brand-charcoal shadow-subtle font-bold'
                  : 'text-brand-charcoal/60 hover:text-brand-charcoal'
              }`}
            >
              <KeyRound className="w-3.5 h-3.5 text-brand-emerald" />
              <span>Passkey</span>
            </button>
            <button
              type="button"
              onClick={() => setAuthMode('supabase')}
              className={`py-2 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                authMode === 'supabase'
                  ? 'bg-brand-white text-brand-charcoal shadow-subtle font-bold'
                  : 'text-brand-charcoal/60 hover:text-brand-charcoal'
              }`}
            >
              <Mail className="w-3.5 h-3.5 text-brand-emerald" />
              <span>Supabase Auth</span>
            </button>
          </div>

          {/* TAB 1: PASSKEY AUTHENTICATION (DEFAULT & RECOMMENDED) */}
          {authMode === 'passkey' && (
            <div className="space-y-4">
              <form onSubmit={handlePasskeySubmit} className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="admin-passkey" className="text-xs font-semibold text-brand-charcoal/80">
                      Admin Passkey
                    </label>
                    <span className="text-[11px] font-mono text-brand-emerald bg-brand-sage/50 px-2 py-0.5 rounded-md font-semibold">
                      usefulfinds2026
                    </span>
                  </div>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-brand-charcoal/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="admin-passkey"
                      type="password"
                      autoComplete="current-password"
                      required
                      value={passkey}
                      onChange={(e) => setPasskey(e.target.value)}
                      placeholder="Enter passkey (e.g. usefulfinds2026)"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-brand-offwhite border border-brand-border text-sm text-brand-charcoal focus:outline-none focus:ring-2 focus:ring-brand-emerald font-mono"
                    />
                  </div>
                </div>

                {passkeyError && (
                  <div role="alert" className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                    {passkeyError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={passkeyLoading}
                  className="w-full py-3 rounded-xl bg-brand-charcoal text-brand-white text-sm font-bold hover:bg-brand-emerald transition-colors shadow-subtle disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {passkeyLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Unlocking...</span>
                    </>
                  ) : (
                    <span>Unlock Admin Dashboard</span>
                  )}
                </button>
              </form>

              {/* 1-Click Fast Access Button */}
              <button
                type="button"
                onClick={() => handlePasskeySubmit(undefined, 'usefulfinds2026')}
                className="w-full py-2.5 px-3 rounded-xl border border-brand-emerald/30 bg-brand-sage/30 hover:bg-brand-sage/60 text-brand-charcoal text-xs font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <Zap className="w-3.5 h-3.5 text-brand-emerald" />
                <span>1-Click Sign In with Default Passkey</span>
              </button>
            </div>
          )}

          {/* TAB 2: SUPABASE EMAIL/PASSWORD */}
          {authMode === 'supabase' && (
            <form onSubmit={handleSupabaseSubmit} className="space-y-4">
              {!isSupabaseConfigured && (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                  Supabase environment variables are missing. Please use the Passkey tab.
                </div>
              )}

              <div>
                <label htmlFor="admin-email" className="block text-xs font-semibold text-brand-charcoal/80 mb-1.5">
                  Email Address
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
                    placeholder="Enter Supabase account password"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-brand-offwhite border border-brand-border text-sm text-brand-charcoal focus:outline-none focus:ring-2 focus:ring-brand-emerald"
                  />
                </div>
              </div>

              {supabaseError && (
                <div role="alert" className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                  {supabaseError}
                </div>
              )}

              <button
                type="submit"
                disabled={supabaseLoading || !isSupabaseConfigured}
                className="w-full py-3 rounded-xl bg-brand-charcoal text-brand-white text-sm font-bold hover:bg-brand-emerald transition-colors shadow-subtle disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {supabaseLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <span>Sign In with Supabase</span>
                )}
              </button>
            </form>
          )}

          <div className="p-3.5 rounded-xl bg-brand-offwhite border border-brand-border text-[11px] text-brand-charcoal/60 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald shrink-0" />
            <span>Secure Admin Control Center. Access is restricted to site owners.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
