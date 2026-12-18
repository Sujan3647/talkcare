// Public Supabase settings (safe for the browser). Accounts are switched on
// automatically once both are set in .env.local.
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
export const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || '';
export const authEnabled = Boolean(supabaseUrl && supabaseAnonKey);
export const googleLoginEnabled = process.env.NEXT_PUBLIC_AUTH_GOOGLE === '1';
