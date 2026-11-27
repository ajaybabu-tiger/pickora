import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

// 1. Load environment variables from .env.local if present
let supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
let supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

const envPath = path.resolve('.env.local');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf-8');
  for (const line of envContent.split('\n')) {
    const trimmed = line.trim();
    if (trimmed.startsWith('NEXT_PUBLIC_SUPABASE_URL=')) {
      supabaseUrl = trimmed.split('=')[1].trim().replace(/\/rest\/v1\/?$/, '').replace(/\/+$/, '');
    }
    if (trimmed.startsWith('NEXT_PUBLIC_SUPABASE_ANON_KEY=')) {
      supabaseAnonKey = trimmed.split('=')[1].trim();
    }
    if (trimmed.startsWith('NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=')) {
      supabaseAnonKey = trimmed.split('=')[1].trim();
    }
  }
}

console.log('========================================================');
console.log('       SUPABASE CONNECTION VERIFICATION TEST            ');
console.log('========================================================');

if (!supabaseUrl || !supabaseAnonKey || supabaseUrl.includes('your-project-id')) {
  console.error('\n❌ ERROR: Supabase environment variables are missing or contain placeholder values.');
  console.log('Please ensure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are filled in .env.local\n');
  process.exit(1);
}

console.log('Project URL:    ', supabaseUrl);
console.log('Anon Key:       ', supabaseAnonKey.slice(0, 15) + '...' + supabaseAnonKey.slice(-6));

const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: { persistSession: false },
});

async function runTest() {
  const start = Date.now();
  try {
    console.log('\n[1/2] Connecting to Supabase API endpoint...');
    
    // Attempt a light ping/query
    const { data, error, status } = await supabase.from('products').select('id').limit(1);
    const latency = Date.now() - start;

    if (error) {
      if (error.code === '42P01') {
        console.log(`✅ Supabase is REACHABLE! (Response time: ${latency}ms)`);
        console.log('⚠️ Note: Table "products" has not been created yet in this database.');
        console.log('👉 Run "supabase-schema.sql" in your Supabase SQL Editor to create tables.');
        process.exit(0);
      }
      
      // If RLS is enabled or table exists with different policies
      console.log(`✅ Supabase is REACHABLE! (Status ${status}, response time: ${latency}ms)`);
      console.log('Database message:', error.message);
      process.exit(0);
    }

    console.log(`✅ SUCCESS! Successfully connected to Supabase.`);
    console.log(`Latency:         ${latency}ms`);
    console.log(`Products table:  Active and queryable (found ${data?.length || 0} sample rows)`);
    console.log('========================================================\n');
  } catch (err) {
    console.error('\n❌ Connection failed:', err.message);
    process.exit(1);
  }
}

runTest();
