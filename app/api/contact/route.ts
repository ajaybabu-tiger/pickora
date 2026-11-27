import { NextResponse } from 'next/server';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Please fill out all required fields.' }, { status: 400 });
    }

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase
        .from('contact_inquiries')
        .insert([{ name, email, subject, message }]);

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
    }

    return NextResponse.json({ success: true, message: 'Message sent successfully.' });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to submit.' }, { status: 500 });
  }
}

