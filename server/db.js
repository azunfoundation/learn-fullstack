// This file creates and exports the Supabase client.
// Import this wherever you need to read/write the database.
//
// Think of Supabase as a remote database with a JavaScript API.
// Instead of writing SQL in code, you call methods like:
//   supabase.from('users').select('*')
//   supabase.from('users').insert([{ ... }])

const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing SUPABASE_URL or SUPABASE_ANON_KEY in your .env file');
  process.exit(1); // Stop the server — it cannot work without a database
}

const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = supabase;
