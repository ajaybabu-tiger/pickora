import { NextResponse } from 'next/server';
import { supabase, isSupabaseConfigured, supabaseUrl } from '@/lib/supabaseClient';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!isSupabaseConfigured || !supabase) {
    return NextResponse.json({
      status: 'error',
      connected: false,
      message: 'Supabase credentials are not configured or contain placeholders in .env.local',
      requiredVariables: ['NEXT_PUBLIC_SUPABASE_URL', 'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (or NEXT_PUBLIC_SUPABASE_ANON_KEY)'],
    }, { status: 400 });
  }

  const startTime = Date.now();
  try {
    const { data, error, status } = await supabase.from('products').select('id').limit(1);
    const latencyMs = Date.now() - startTime;

    if (error) {
      const isAuthError = status === 401 || status === 403 || /invalid api key|jwt/i.test(error.message);
      if (isAuthError) {
        return NextResponse.json({
          status: 'error',
          connected: false,
          reachable: true,
          latencyMs,
          projectUrl: supabaseUrl,
          error: error.message,
          message: 'Supabase API was reached, but authentication failed. Check NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY / NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local.',
        }, { status: status || 401 });
      }

      const isTableMissing = error.code === '42P01' || error.code === 'PGRST205';
      return NextResponse.json({
        status: 'connected',
        connected: true,
        reachable: true,
        latencyMs,
        projectUrl: supabaseUrl,
        tableStatus: isTableMissing
          ? 'Table "products" does not exist yet. Run supabase-schema.sql in Supabase SQL editor.'
          : `Database returned: ${error.message}`,
        message: 'Supabase API is reachable and responding!',
      });
    }

    return NextResponse.json({
      status: 'connected',
      connected: true,
      reachable: true,
      latencyMs,
      projectUrl: supabaseUrl,
      tableStatus: 'Table "products" is active and queryable',
      message: 'Supabase connection verified successfully!',
    });
  } catch (err: any) {
    return NextResponse.json({
      status: 'error',
      connected: false,
      reachable: false,
      error: err.message || 'Failed to reach Supabase',
    }, { status: 500 });
  }
}
