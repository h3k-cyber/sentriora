# Supabase Configuration for Sentriora Frontend
# Copy this file to supabase-config.js and replace with your actual values
# NEVER commit the actual supabase-config.js with real credentials

// Supabase Configuration
// Get these from your Supabase project dashboard:
// Settings > API > Project URL and API Keys

const SUPABASE_CONFIG = {
  // Project URL from Supabase Dashboard > Settings > API
  url: 'https://your-project-ref.supabase.co',

  // Public anon key from Supabase Dashboard > Settings > API
  // This key is safe to use in the browser
  anonKey: 'your-anon-key-here'
};

// Export for use in other modules
window.SUPABASE_CONFIG = SUPABASE_CONFIG;