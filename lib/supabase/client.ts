'use client';
import { createBrowserClient } from '@supabase/ssr';
import type { SupabaseClient } from '@supabase/supabase-js';
import { authEnabled, supabaseAnonKey, supabaseUrl } from './config';

let client: SupabaseClient | null = null;

/** Browser Supabase client, or null when accounts aren't configured. */
export function supabaseBrowser() {
  if (!authEnabled) return null;
  if (!client) client = createBrowserClient(supabaseUrl, supabaseAnonKey);
  return client;
}
