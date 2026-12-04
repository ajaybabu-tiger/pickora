import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const rawAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  '';

// Clean URL in case of trailing slash or rest endpoint path
export const supabaseUrl = rawUrl.replace(/\/rest\/v1\/?$/, '').replace(/\/+$/, '');
export const supabaseAnonKey = rawAnonKey.trim();

const PLACEHOLDER_URLS = new Set([
  'https://your-project-id.supabase.co',
  'https://your-supabase-id.supabase.co',
  'https://your-project.supabase.co',
]);

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  supabaseUrl.startsWith('https://') &&
  !PLACEHOLDER_URLS.has(supabaseUrl) &&
  !supabaseAnonKey.includes('your-anon-public-key') &&
  !supabaseAnonKey.includes('your-publishable-key') &&
  supabaseAnonKey !== 'your-anon-key'
);

// Reusable no-store fetch wrapper so Next.js 14 server Data Cache never serves stale Supabase responses
const noStoreFetch: typeof fetch = (input, init) => {
  return fetch(input, {
    ...init,
    cache: 'no-store',
  });
};

// Reusable Supabase client using official client library and anon key
let _supabaseInstance: SupabaseClient<any> | null = null;

export function getSupabaseClient(): SupabaseClient<any> | null {
  if (!isSupabaseConfigured) return null;
  if (!_supabaseInstance) {
    _supabaseInstance = createClient<any>(supabaseUrl, supabaseAnonKey, {
      global: {
        fetch: noStoreFetch,
      },
      auth: {
        persistSession: typeof window !== 'undefined',
        autoRefreshToken: typeof window !== 'undefined',
      },
    });
  }
  return _supabaseInstance;
}

/**
 * Creates a request-scoped Supabase client authenticated with the user's JWT.
 * Enforces Postgres RLS as the authenticated user without ever using a service_role key.
 */
export function createAuthenticatedSupabaseClient(accessToken: string): SupabaseClient<any> | null {
  if (!isSupabaseConfigured || !accessToken) return null;
  return createClient<any>(supabaseUrl, supabaseAnonKey, {
    global: {
      fetch: noStoreFetch,
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export const supabase = getSupabaseClient();
