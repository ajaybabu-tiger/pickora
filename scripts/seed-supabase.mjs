import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

// Read .env.local
const envContent = fs.readFileSync(path.resolve('.env.local'), 'utf-8');
const lines = envContent.split('\n');
let supabaseUrl = '';
let supabaseAnonKey = '';

for (const line of lines) {
  const trimmed = line.trim();
  if (trimmed.startsWith('NEXT_PUBLIC_SUPABASE_URL=')) {
    supabaseUrl = trimmed.split('=')[1].trim().replace(/\/rest\/v1\/?$/, '').replace(/\/+$/, '');
  }
  if (trimmed.startsWith('NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=') || trimmed.startsWith('NEXT_PUBLIC_SUPABASE_ANON_KEY=')) {
    supabaseAnonKey = trimmed.split('=').slice(1).join('=').trim();
  }
}

console.log('Testing Supabase Connection:');
console.log('Project URL:', supabaseUrl);

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function checkAndSeed() {
  try {
    const { data, error } = await supabase.from('products').select('id').limit(1);
    if (error) {
      if (error.code === '42P01') { // undefined_table
        console.log('\n[ATTENTION NEEDED]');
        console.log('The table "products" does not exist yet in your Supabase project.');
        console.log('Please run the SQL schema in your Supabase SQL Editor:');
        console.log('1. Open your Supabase Dashboard -> SQL Editor');
        console.log('2. Paste the contents of supabase-schema.sql');
        console.log('3. Click "Run"');
        return;
      }
      console.error('Error connecting to Supabase:', error.message);
      return;
    }

    console.log('\n[SUCCESS] Supabase connection established!');
    console.log('Found', data.length, 'records in products table.');
  } catch (err) {
    console.error('Connection test failed:', err);
  }
}

checkAndSeed();

