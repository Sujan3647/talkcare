'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabaseBrowser } from '../../lib/supabase/client';
import { services, sessionTypes, sessionModes } from '../../lib/services';
import { formatDate, formatTime } from '../../lib/slots';
import { validPhone } from '../../lib/validate';
import type { Appointment } from '../../lib/store';

const STATUS: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-800',
  confirmed: 'bg-emerald-100 text-emerald-800',
  completed: 'bg-slate-200 text-slate-700',
  cancelled: 'bg-red-100 text-red-700',
};
const nameOf = (list: readonly { id: string; name: string }[], id: string) => list.find((x) => x.id === id)?.name || id;

export function SignOutButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={async () => {
        await supabaseBrowser()?.auth.signOut();
        router.replace('/');
        router.refresh();
      }}
      className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink ring-1 ring-gray-200 hover:ring-ink"
    >
      Log out
    </button>
  );
}

export function ProfileForm({ initialName, initialPhone, email }: { initialName: string; initialPhone: string; email: string }) {
  const router = useRouter();
  const [name, setName] = useState(initialName);
  const [phone, setPhone] = useState(initialPhone);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2) return setMsg({ ok: false, text: 'Please enter your name.' });
    if (phone.trim() && !validPhone(phone.trim())) return setMsg({ ok: false, text: 'Please enter a valid phone number.' });
    setBusy(true);
    const { error } = (await supabaseBrowser()?.auth.updateUser({ data: { full_name: name.trim(), phone: phone.trim() } })) || {};
    setBusy(false);
    setMsg(error ? { ok: false, text: error.message } : { ok: true, text: 'Saved.' });
    if (!error) router.refresh();
  }

  return (
    <form onSubmit={save} className="space-y-4">
      <div>
        <label htmlFor="pf-name" className="mb-1.5 block text-sm font-semibold">Full name</label>
        <input id="pf-name" className="tc-field" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div>
        <label htmlFor="pf-email" className="mb-1.5 block text-sm font-semibold">Email</label>
        <input id="pf-email" className="tc-field bg-gray-50 text-muted" value={email} disabled />
      </div>
      <div>
        <label htmlFor="pf-phone" className="mb-1.5 block text-sm font-semibold">Phone / WhatsApp</label>
        <input id="pf-phone" type="tel" inputMode="tel" className="tc-field" autoComplete="tel" placeholder="+91" value={phone} onChange={(e) => setPhone(e.target.value)} />
      </div>
      {msg && <p role="status" className={`text-sm ${msg.ok ? 'text-brand' : 'text-red-600'}`}>{msg.text}</p>}
      <div className="flex flex-wrap items-center gap-4">
        <button disabled={busy} className="rounded-full bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark disabled:opacity-70">{busy ? 'Saving…' : 'Save details'}</button>
        <Link href="/forgot-password" className="text-sm font-semibold text-brand">Change password</Link>
      </div>
    </form>
  );
}

export function AppointmentList({ upcoming, past }: { upcoming: Appointment[]; past: Appointment[] }) {
  const router = useRouter();
  const [busyId, setBusyId] = useState('');
  const [confirmId, setConfirmId] = useState('');
  const [error, setError] = useState('');

  async function cancel(id: string) {
    setBusyId(id);
    setError('');
    const res = await fetch('/api/account/appointments', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) });
    const d = await res.json().catch(() => ({}));
    setBusyId('');
    setConfirmId('');
    if (!res.ok) return setError(d.error || 'Could not cancel. Please contact us.');
    router.refresh();
  }

  const card = (a: Appointment, canCancel: boolean) => (
    <li key={a.id} className="rounded-2xl bg-white p-5 ring-1 ring-gray-100">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-lg font-bold">{formatDate(a.date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</div>
          <div className="text-sm text-muted">{formatTime(a.time)} IST · {nameOf(sessionTypes, a.sessionType)} · {nameOf(sessionModes, a.mode)}</div>
        </div>
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${STATUS[a.status]}`}>{a.status}</span>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm">
        <span className="text-[#4A5568]">
          {services.find((s) => s.slug === a.service)?.name || 'General'}{a.concern && ` — ${a.concern}`}
          <span className="ml-2 font-mono text-xs text-muted">{a.ref}</span>
        </span>
        {canCancel && (
          confirmId === a.id ? (
            <span className="flex items-center gap-2">
              <span className="text-muted">Cancel this session?</span>
              <button type="button" onClick={() => cancel(a.id)} disabled={busyId === a.id} className="rounded-full bg-red-600 px-4 py-1.5 font-semibold text-white disabled:opacity-60">{busyId === a.id ? '…' : 'Yes, cancel'}</button>
              <button type="button" onClick={() => setConfirmId('')} className="rounded-full px-3 py-1.5 font-semibold text-ink hover:bg-gray-100">Keep</button>
            </span>
          ) : (
            <button type="button" onClick={() => setConfirmId(a.id)} className="font-semibold text-red-600 hover:underline">Cancel</button>
          )
        )}
      </div>
    </li>
  );

  return (
    <div className="space-y-8">
      {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <div>
        <h2 className="mb-3 text-base font-bold uppercase tracking-[0.12em] text-brand">Upcoming</h2>
        {upcoming.length ? (
          <ul className="space-y-3">{upcoming.map((a) => card(a, true))}</ul>
        ) : (
          <div className="rounded-2xl bg-white p-6 text-center ring-1 ring-gray-100">
            <p className="text-muted">No upcoming sessions.</p>
            <Link href="/appointment" className="mt-4 inline-flex rounded-full bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark">Book a session</Link>
          </div>
        )}
      </div>
      {past.length > 0 && (
        <div>
          <h2 className="mb-3 text-base font-bold uppercase tracking-[0.12em] text-muted">Past & cancelled</h2>
          <ul className="space-y-3 opacity-80">{past.map((a) => card(a, false))}</ul>
        </div>
      )}
    </div>
  );
}
