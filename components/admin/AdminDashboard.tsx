'use client';
import { useCallback, useEffect, useState } from 'react';
import { services, sessionTypes, sessionModes } from '../../lib/services';
import { formatDate, formatTime, todayIST } from '../../lib/slots';
import type { Appointment, AppointmentStatus } from '../../lib/store';

type Message = { id: string; createdAt: string; name: string; email: string; phone: string; subject: string; message: string };

const STATUS_STYLE: Record<AppointmentStatus, string> = {
  pending: 'bg-amber-100 text-amber-800',
  confirmed: 'bg-emerald-100 text-emerald-800',
  completed: 'bg-slate-200 text-slate-700',
  cancelled: 'bg-red-100 text-red-700',
};

const label = (list: readonly { id: string; name: string }[], id: string) => list.find((x) => x.id === id)?.name || id;

export default function AdminDashboard() {
  const [key, setKey] = useState('');
  const [authed, setAuthed] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState<{ appointments: Appointment[]; messages: Message[]; backend?: string } | null>(null);
  const [tab, setTab] = useState<'upcoming' | 'past' | 'messages'>('upcoming');

  const load = useCallback(async (k: string) => {
    setError('');
    const res = await fetch('/api/admin/appointments', { headers: { 'x-admin-key': k } });
    const d = await res.json();
    if (!res.ok) {
      setError(d.error);
      setAuthed(false);
      sessionStorage.removeItem('tc-admin');
      return;
    }
    setData(d);
    setAuthed(true);
    sessionStorage.setItem('tc-admin', k);
  }, []);

  useEffect(() => {
    const k = sessionStorage.getItem('tc-admin');
    if (k) {
      setKey(k);
      load(k);
    }
  }, [load]);

  async function setStatus(id: string, status: AppointmentStatus) {
    const res = await fetch('/api/admin/appointments', { method: 'PATCH', headers: { 'Content-Type': 'application/json', 'x-admin-key': key }, body: JSON.stringify({ id, status }) });
    if (res.ok) return load(key);
    const d = await res.json().catch(() => ({}));
    alert(d.error || 'Could not update status');
  }

  if (!authed) {
    return (
      <form onSubmit={(e) => { e.preventDefault(); load(key); }} className="mx-auto mt-20 max-w-sm rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-100">
        <img src="/logo/talkcare-logo.png" alt="TalkCare" className="mb-6 h-9" />
        <h1 className="mb-4 text-xl font-bold">Admin sign in</h1>
        <label htmlFor="adm-key" className="mb-1.5 block text-sm font-semibold">Password</label>
        <input id="adm-key" type="password" className="tc-field" value={key} onChange={(e) => setKey(e.target.value)} autoFocus />
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        <button className="mt-5 w-full rounded-full bg-brand py-3 font-semibold text-white hover:bg-brand-dark">Sign in</button>
      </form>
    );
  }

  const today = todayIST();
  const appts = data?.appointments || [];
  const upcoming = appts.filter((a) => a.date >= today && a.status !== 'cancelled' && a.status !== 'completed');
  const past = appts.filter((a) => !upcoming.includes(a)).reverse();
  const list = tab === 'upcoming' ? upcoming : past;

  return (
    <div className="mx-auto max-w-[1200px]">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src="/logo/talkcare-logo.png" alt="TalkCare" className="h-8" />
          {data?.backend && (
            <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${data.backend === 'supabase' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
              {data.backend === 'supabase' ? 'Supabase' : 'Local file storage'}
            </span>
          )}
        </div>
        <div className="flex gap-2">
          <button onClick={() => load(key)} className="rounded-full bg-white px-4 py-2 text-sm font-semibold ring-1 ring-gray-200 hover:ring-brand">Refresh</button>
          <button onClick={() => { sessionStorage.removeItem('tc-admin'); setAuthed(false); setKey(''); }} className="rounded-full bg-white px-4 py-2 text-sm font-semibold ring-1 ring-gray-200 hover:ring-brand">Sign out</button>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ['Upcoming', upcoming.length],
          ['Pending', appts.filter((a) => a.status === 'pending').length],
          ['Today', appts.filter((a) => a.date === today && a.status !== 'cancelled').length],
          ['Messages', data?.messages.length || 0],
        ].map(([l, n]) => (
          <div key={l} className="rounded-2xl bg-white p-4 ring-1 ring-gray-100">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted">{l}</div>
            <div className="mt-1 text-2xl font-bold">{n}</div>
          </div>
        ))}
      </div>

      <div className="no-scrollbar mb-4 flex gap-2 overflow-x-auto">
        {(['upcoming', 'past', 'messages'] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold capitalize ${tab === t ? 'bg-ink text-white' : 'bg-white text-ink ring-1 ring-gray-200'}`}>{t}</button>
        ))}
      </div>

      {tab !== 'messages' ? (
        list.length === 0 ? <p className="rounded-2xl bg-white p-8 text-center text-muted ring-1 ring-gray-100">Nothing here yet.</p> : (
          <div className="grid gap-3">
            {list.map((a) => (
              <div key={a.id} className="rounded-2xl bg-white p-5 ring-1 ring-gray-100">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold">{a.name}</span>
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${STATUS_STYLE[a.status]}`}>{a.status}</span>
                      <span className="font-mono text-xs text-muted">{a.ref}</span>
                    </div>
                    <div className="mt-1 text-sm text-muted">{formatDate(a.date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })} · {formatTime(a.time)} IST</div>
                  </div>
                  <select value={a.status} onChange={(e) => setStatus(a.id, e.target.value as AppointmentStatus)} className="tc-field !w-auto !py-2 text-sm" aria-label="Status">
                    {Object.keys(STATUS_STYLE).map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="mt-3 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2 lg:grid-cols-3">
                  <div><span className="text-muted">Area: </span>{services.find((s) => s.slug === a.service)?.name || 'Not sure yet'}{a.concern && ` — ${a.concern}`}</div>
                  <div><span className="text-muted">Session: </span>{label(sessionTypes, a.sessionType)} · {label(sessionModes, a.mode)}</div>
                  <div><span className="text-muted">Language: </span>{a.language}{a.ageGroup && ` · ${a.ageGroup}`}</div>
                  <div className="break-all"><span className="text-muted">Email: </span><a href={`mailto:${a.email}`} className="text-brand">{a.email}</a></div>
                  <div><span className="text-muted">Phone: </span><a href={`tel:${a.phone}`} className="text-brand">{a.phone}</a></div>
                  <div><span className="text-muted">First time: </span>{a.firstTime ? 'Yes' : 'No'}</div>
                </div>
                {a.notes && <p className="mt-3 whitespace-pre-wrap rounded-xl bg-[#F7FAFA] p-3 text-sm">{a.notes}</p>}
              </div>
            ))}
          </div>
        )
      ) : (
        (data?.messages.length || 0) === 0 ? <p className="rounded-2xl bg-white p-8 text-center text-muted ring-1 ring-gray-100">No messages yet.</p> : (
          <div className="grid gap-3">
            {(data?.messages || []).map((m) => (
              <div key={m.id} className="rounded-2xl bg-white p-5 ring-1 ring-gray-100">
                <div className="flex flex-wrap justify-between gap-2">
                  <span className="font-bold">{m.name} <span className="font-normal text-muted">· {m.subject}</span></span>
                  <span className="text-xs text-muted">{new Date(m.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</span>
                </div>
                <div className="mt-1 text-sm"><a href={`mailto:${m.email}`} className="text-brand">{m.email}</a>{m.phone && ` · ${m.phone}`}</div>
                <p className="mt-3 whitespace-pre-wrap text-sm text-[#4A5568]">{m.message}</p>
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
}
