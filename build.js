#!/usr/bin/env node
// Build script to inject environment variables into supabase-config.js

const fs = require('fs');
const path = require('path');

const configPath = path.join(__dirname, 'public', 'assets', 'js', 'supabase-config.js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Error: SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY (or SUPABASE_ANON_KEY) must be set as environment variables');
  process.exit(1);
}

const template = fs.readFileSync(configPath, 'utf8');

const output = template
  .replace('__SUPABASE_URL__', supabaseUrl)
  .replace('__SUPABASE_ANON_KEY__', supabaseAnonKey);

fs.writeFileSync(configPath, output);

console.log('Supabase config injected successfully');
console.log('URL:', supabaseUrl);
console.log('Anon key:', supabaseAnonKey.substring(0, 20) + '...');