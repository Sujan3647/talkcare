'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { supabaseBrowser } from '../../lib/supabase/client';
import { googleLoginEnabled } from '../../lib/supabase/config';
import { EMAIL_RE } from '../../lib/validate';

type Mode = 'login' | 'signup' | 'forgot';

const titles: Record<Mode, { h: string; sub: string; cta: string }> = {
  login: { h: 'Welcome back', sub: 'Log in to see and manage your sessions.', cta: 'Log in' },
  signup: { h: 'Create your account', sub: 'Book faster and keep track of your sessions in one place.', cta: 'Create account' },
  forgot: { h: 'Reset your password', sub: "Enter your email and we'll send you a reset link.", cta: 'Send reset link' },
};

/** Only allow redirects back into this site. */
function safeNext(v: string | null) {
  return v && v.startsWith('/') && !v.startsWith('//') ? v : '/account';
}

function friendly(msg: string) {
  if (/invalid login credentials/i.test(msg)) return 'Email or password is incorrect.';
  if (/email not confirmed/i.test(msg)) return 'Please confirm your email first — check your inbox for the link.';
  if (/already registered/i.test(msg)) return 'An account with this email already exists. Try logging in.';
  if (/provider is not enabled/i.test(msg)) return 'Google sign-in is not enabled yet.';
  if (/rate limit/i.test(msg)) return 'Too many attempts. Please wait a minute and try again.';
  return msg;
}

export default function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(params.get('next'));
  const sb = supabaseBrowser();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(params.get('error') ? 'That link is invalid or has expired. Please try again.' : '');
  const [notice, setNotice] = useState('');

  if (!sb) {
    return (
      <div className="rounded-2xl bg-amber-50 p-5 text-sm text-amber-900">
        <strong>Accounts aren&apos;t switched on yet.</strong> Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and{' '}
        <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to <code>.env.local</code> and restart the server. You can still{' '}
        <Link href="/appointment" className="font-semibold underline">book as a guest</Link>.
      </div>
    );
  }
  const client = sb;
  const callback = (to: string) => `${window.location.origin}/auth/callback?next=${encodeURIComponent(to)}`;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setNotice('');
    if (mode === 'signup' && name.trim().length < 2) return setError('Please enter your name.');
    if (!EMAIL_RE.test(email.trim())) return setError('Please enter a valid email address.');
    if (mode !== 'forgot' && password.length < (mode === 'signup' ? 8 : 1)) {
      return setError(mode === 'signup' ? 'Password must be at least 8 characters.' : 'Please enter your password.');
    }
    setBusy(true);
    try {
      if (mode === 'login') {
        const { error } = await client.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
        router.replace(next);
        router.refresh();
      } else if (mode === 'signup') {
        const { data, error } = await client.auth.signUp({
          email: email.trim(),
          password,
          options: { data: { full_name: name.trim() }, emailRedirectTo: callback(next) },
        });
        if (error) throw error;
        // Supabase returns a user with no identities when the email is already taken.
        if (data.user && data.user.identities?.length === 0) throw new Error('User already registered');
        if (data.session) {
          router.replace(next);
          router.refresh();
        } else {
          setNotice(`We've sent a confirmation link to ${email.trim()}. Click it to activate your account.`);
        }
      } else {
        const { error } = await client.auth.resetPasswordForEmail(email.trim(), { redirectTo: callback('/account/reset-password') });
        if (error) throw error;
        setNotice('If an account exists for that email, a reset link is on its way.');
      }
    } catch (err) {
      setError(friendly(err instanceof Error ? err.message : 'Something went wrong.'));
    } finally {
      setBusy(false);
    }
  }

  async function google() {
    setError('');
    const { error } = await client.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: callback(next) } });
    if (error) setError(friendly(error.message));
  }

  const t = titles[mode];

  return (
    <div>
      <h1 className="font-display text-4xl leading-tight text-ink">{t.h}</h1>
      <p className="mt-2 text-muted">{t.sub}</p>

      {notice ? (
        <div role="status" className="mt-8 rounded-2xl bg-brand-light p-5 text-sm text-ink">{notice}</div>
      ) : (
        <>
          {googleLoginEnabled && mode !== 'forgot' && (
            <>
              <button type="button" onClick={google} className="mt-8 flex w-full items-center justify-center gap-3 rounded-full border-2! border-gray-200! bg-white py-3 font-semibold text-ink transition hover:border-ink!">
                <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>
                Continue with Google
              </button>
              <div className="my-6 flex items-center gap-3 text-xs text-muted"><span className="h-px flex-1 bg-gray-200" />or<span className="h-px flex-1 bg-gray-200" /></div>
            </>
          )}

          <form onSubmit={submit} noValidate className={`space-y-4 ${googleLoginEnabled && mode !== 'forgot' ? '' : 'mt-8'}`}>
            {mode === 'signup' && (
              <div>
                <label htmlFor="au-name" className="mb-1.5 block text-sm font-semibold">Full name</label>
                <input id="au-name" className="tc-field" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
            )}
            <div>
              <label htmlFor="au-email" className="mb-1.5 block text-sm font-semibold">Email</label>
              <input id="au-email" type="email" inputMode="email" className="tc-field" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            {mode !== 'forgot' && (
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label htmlFor="au-pw" className="text-sm font-semibold">Password</label>
                  {mode === 'login' && <Link href="/forgot-password" className="text-sm font-semibold text-brand">Forgot?</Link>}
                </div>
                <div className="relative">
                  <input
                    id="au-pw"
                    type={showPw ? 'text' : 'password'}
                    className="tc-field pr-16"
                    autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-semibold text-muted hover:text-ink">
                    {showPw ? 'Hide' : 'Show'}
                  </button>
                </div>
                {mode === 'signup' && <p className="mt-1.5 text-xs text-muted">At least 8 characters.</p>}
              </div>
            )}
            {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
            <button type="submit" disabled={busy} className="w-full rounded-full bg-brand py-3.5 font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark disabled:opacity-70">
              {busy ? 'Please wait…' : t.cta}
            </button>
          </form>
        </>
      )}

      <p className="mt-8 text-center text-sm text-muted">
        {mode === 'login' && <>New to TalkCare? <Link href={`/signup${next !== '/account' ? `?next=${encodeURIComponent(next)}` : ''}`} className="font-semibold text-brand">Create an account</Link></>}
        {mode === 'signup' && <>Already have an account? <Link href={`/login${next !== '/account' ? `?next=${encodeURIComponent(next)}` : ''}`} className="font-semibold text-brand">Log in</Link></>}
        {mode === 'forgot' && <>Remembered it? <Link href="/login" className="font-semibold text-brand">Back to log in</Link></>}
      </p>
    </div>
  );
}
