import { cookies } from 'next/headers';
import { createServerClient } from '@supabase/ssr';
import { authEnabled, supabaseAnonKey, supabaseUrl } from './config';

/** Server Supabase client bound to the visitor's auth cookies. */
export async function supabaseServer() {
  if (!authEnabled) return null;
  const store = await cookies();
  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // Called from a Server Component, where cookies are read-only.
          // proxy.ts refreshes the session, so this is safe to ignore.
        }
      },
    },
  });
}

/** The signed-in user, verified with Supabase Auth (not just the cookie). */
export async function currentUser() {
  const sb = await supabaseServer();
  if (!sb) return null;
  const { data } = await sb.auth.getUser();
  return data.user;
}
