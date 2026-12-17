// Supabase Configuration for Sentriora Frontend
// This file is generated at build time from environment variables
// NEVER commit actual credentials - they are injected at build time

const SUPABASE_CONFIG = {
  url: '__SUPABASE_URL__',
  anonKey: '__SUPABASE_ANON_KEY__'
};

window.SUPABASE_CONFIG = SUPABASE_CONFIG;