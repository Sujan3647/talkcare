import { NextResponse } from 'next/server';
import type { EmailOtpType } from '@supabase/supabase-js';
import { supabaseServer } from '../../../lib/supabase/server';

export const dynamic = 'force-dynamic';

// Landing point for email confirmation, password-reset and Google sign-in links.
export async function GET(req: Request) {
  const url = new URL(req.url);
  const nextParam = url.searchParams.get('next') || '/account';
  const next = nextParam.startsWith('/') && !nextParam.startsWith('//') ? nextParam : '/account';
  const code = url.searchParams.get('code');
  const tokenHash = url.searchParams.get('token_hash');
  const type = url.searchParams.get('type') as EmailOtpType | null;

  const sb = await supabaseServer();
  if (sb) {
    const { error } = code
      ? await sb.auth.exchangeCodeForSession(code)
      : tokenHash && type
        ? await sb.auth.verifyOtp({ token_hash: tokenHash, type })
        : { error: new Error('missing code') };
    if (!error) return NextResponse.redirect(new URL(next, url.origin));
  }
  return NextResponse.redirect(new URL('/login?error=link', url.origin));
}
