'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabaseBrowser } from '../../lib/supabase/client';

export default function ResetPasswordForm() {
  const router = useRouter();
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (pw.length < 8) return setError('Password must be at least 8 characters.');
    if (pw !== pw2) return setError('The two passwords do not match.');
    const sb = supabaseBrowser();
    if (!sb) return setError('Accounts are not configured.');
    setBusy(true);
    const { error } = await sb.auth.updateUser({ password: pw });
    setBusy(false);
    if (error) {
      setError(/session/i.test(error.message) ? 'Your reset link has expired. Please request a new one.' : error.message);
      return;
    }
    router.replace('/account?updated=password');
    router.refresh();
  }

  return (
    <div>
      <h1 className="font-display text-4xl leading-tight text-ink">Choose a new password</h1>
      <p className="mt-2 text-muted">Make it at least 8 characters.</p>
      <form onSubmit={submit} className="mt-8 space-y-4">
        <div>
          <label htmlFor="rp-1" className="mb-1.5 block text-sm font-semibold">New password</label>
          <input id="rp-1" type="password" autoComplete="new-password" className="tc-field" value={pw} onChange={(e) => setPw(e.target.value)} />
        </div>
        <div>
          <label htmlFor="rp-2" className="mb-1.5 block text-sm font-semibold">Confirm password</label>
          <input id="rp-2" type="password" autoComplete="new-password" className="tc-field" value={pw2} onChange={(e) => setPw2(e.target.value)} />
        </div>
        {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error} {/expired/.test(error) && <Link href="/forgot-password" className="font-semibold underline">Request link</Link>}</p>}
        <button disabled={busy} className="w-full rounded-full bg-brand py-3.5 font-semibold text-white hover:bg-brand-dark disabled:opacity-70">{busy ? 'Saving…' : 'Save password'}</button>
      </form>
    </div>
  );
}
