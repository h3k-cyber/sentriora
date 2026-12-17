// Supabase Configuration for Sentriora Frontend
// Uses the project URL and publishable key from Supabase Dashboard
// NEVER commit secret keys to this file - only the public anon/publishable key

// Supabase Configuration
// Project URL from Supabase Dashboard > Settings > API
// Publishable key from Supabase Dashboard > Settings > API

const SUPABASE_CONFIG = {
  // Project URL from Supabase Dashboard > Settings > API
  url: 'https://wwwtxnijkksfmudyprsn.supabase.co',

  // Public publishable key from Supabase Dashboard > Settings > API
  // This key is safe to use in the browser (RLS policies protect data)
  anonKey: 'sb_publishable__bdMbIfPF6gNynXmh8jICA_rteQMPk8'
};

// Export for use in other modules
window.SUPABASE_CONFIG = SUPABASE_CONFIG;