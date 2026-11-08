import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Environment variables for Supabase (Vite client-side)
const supabaseUrl = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_URL) || '';
const supabaseAnonKey = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_ANON_KEY) || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

/**
 * Notice: The app has a high-reliability local/offline storage architecture
 * that works immediately without any external API keys.
 * When you add your Supabase credentials to .env (VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY),
 * the app can sync seamlessly with your cloud database.
 */
