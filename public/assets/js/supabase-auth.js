// Supabase Client Module for Sentriora Frontend
// Uses only public anon key - no secret keys in browser

import { SUPABASE_CONFIG } from './supabase-config.js';

// Initialize Supabase client
const supabase = window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);

// Auth state management
let currentUser = null;
let currentSession = null;

// Initialize auth state on page load
async function initializeAuth() {
  const { data: { session } } = await supabase.auth.getSession();
  if (session) {
    currentSession = session;
    currentUser = session.user;
    updateAuthUI(true);
  } else {
    updateAuthUI(false);
  }

  // Listen for auth changes
  supabase.auth.onAuthStateChange((event, session) => {
    currentSession = session;
    currentUser = session?.user || null;
    updateAuthUI(!!session);

    if (event === 'SIGNED_IN') {
      console.log('User signed in:', session.user.email);
    } else if (event === 'SIGNED_OUT') {
      console.log('User signed out');
      sessionStorage.removeItem('sentriora_session');
    }
  });
}

// Update UI based on auth state
function updateAuthUI(isAuthenticated) {
  const authButtons = document.querySelectorAll('[data-auth-button]');
  const userElements = document.querySelectorAll('[data-user-element]');

  authButtons.forEach(btn => btn.style.display = isAuthenticated ? 'none' : 'inline-flex');
  userElements.forEach(el => el.style.display = isAuthenticated ? 'block' : 'none');

  if (isAuthenticated && currentUser) {
    const userEmailElements = document.querySelectorAll('[data-user-email]');
    userEmailElements.forEach(el => el.textContent = currentUser.email);
    const userNameElements = document.querySelectorAll('[data-user-name]');
    userNameElements.forEach(el => el.textContent = currentUser.user_metadata?.full_name || currentUser.email);
    const userRoleElements = document.querySelectorAll('[data-user-role]');
    userRoleElements.forEach(el => el.textContent = currentUser.user_metadata?.role || 'customer');
    const userAvatarElements = document.querySelectorAll('[data-user-avatar]');
    userAvatarElements.forEach(el => {
      const initials = currentUser.email?.charAt(0).toUpperCase() || 'U';
      el.textContent = initials;
    });
    const userCreatedElements = document.querySelectorAll('[data-user-created]');
    userCreatedElements.forEach(el => {
      const created = currentUser.created_at ? new Date(currentUser.created_at).toLocaleDateString() : 'N/A';
      el.textContent = created;
    });
    const userEmailVerifiedElements = document.querySelectorAll('[data-user-email-verified]');
    userEmailVerifiedElements.forEach(el => {
      el.textContent = currentUser.email_confirmed_at ? 'Yes' : 'No';
      el.style.color = currentUser.email_confirmed_at ? 'var(--emerald)' : 'var(--secondary-text)';
    });
    const settingsEmailElements = document.querySelectorAll('[data-settings-email]');
    settingsEmailElements.forEach(el => el.textContent = currentUser.email);
    const settingsNameElements = document.querySelectorAll('[data-settings-name]');
    settingsNameElements.forEach(el => el.textContent = currentUser.user_metadata?.full_name || 'Not set');
  }
}

// Sign in with email and password
async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password
  });

  if (error) throw error;
  return { user: data.user, session: data.session };
}

// Sign up with email and password
async function signUp(email, password, metadata = {}) {
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
    options: {
      data: metadata
    }
  });

  if (error) throw error;
  return { user: data.user, session: data.session };
}

// Sign out
async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
  sessionStorage.removeItem('sentriora_session');
  window.location.href = '/login/';
}

// Get current session
function getSession() {
  return currentSession;
}

// Get current user
function getUser() {
  return currentUser;
}

// Request password reset
async function requestPasswordReset(email) {
  const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
    redirectTo: `${window.location.origin}/reset-password/`
  });
  if (error) throw error;
}

// Update user profile
async function updateProfile(updates) {
  const { data, error } = await supabase.auth.updateUser({
    data: updates
  });
  if (error) throw error;
  return data.user;
}

// Export for use in other scripts
window.SentrioraAuth = {
  supabase,
  initializeAuth,
  signIn,
  signUp,
  signOut,
  getSession,
  getUser,
  requestPasswordReset,
  updateProfile,
  get currentUser() { return currentUser; },
  get currentSession() { return currentSession; }
};

// Auto-initialize on DOM ready
document.addEventListener('DOMContentLoaded', initializeAuth);