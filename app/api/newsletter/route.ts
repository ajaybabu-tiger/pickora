import { NextResponse } from 'next/server';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Valid email address is required.' }, { status: 400 });
    }

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase
        .from('newsletter_subscribers')
        .insert([{ email: email.toLowerCase().trim(), source: 'web' }]);

      if (error && error.code !== '23505') { // 23505 is unique violation (already subscribed)
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
    }

    return NextResponse.json({ success: true, message: 'Subscribed successfully.' });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Subscription failed.' }, { status: 500 });
  }
}

