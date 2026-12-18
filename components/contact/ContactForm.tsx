'use client';
import { useState } from 'react';
import { EMAIL_RE, validPhone } from '../../lib/validate';

const SUBJECTS = ['General question', 'Booking help', 'Change or cancel a session', 'Partnerships & workshops', 'Feedback', 'Other'];

export default function ContactForm() {
  const [f, setF] = useState({ name: '', email: '', phone: '', subject: SUBJECTS[0], message: '', company: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [msg, setMsg] = useState('');

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (f.name.trim().length < 2) er.name = 'Please enter your name';
    if (!EMAIL_RE.test(f.email.trim())) er.email = 'Please enter a valid email';
    if (f.phone.trim() && !validPhone(f.phone.trim())) er.phone = 'Please enter a valid phone number';
    if (f.message.trim().length < 10) er.message = 'Please write a little more (at least 10 characters)';
    setErrors(er);
    if (Object.keys(er).length) return;

    setState('sending');
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) });
      const data = await res.json();
      if (!res.ok) {
        setErrors(data.errors || {});
        throw new Error(data.error);
      }
      setState('sent');
    } catch (err) {
      setState('error');
      setMsg(err instanceof Error && err.message ? err.message : 'Something went wrong. Please try again.');
    }
  }

  if (state === 'sent') {
    return (
      <div className="flex h-full flex-col items-center justify-center py-10 text-center">
        <div className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-brand-light text-brand">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
        </div>
        <h3 className="font-display text-3xl">Message sent</h3>
        <p className="mt-2 max-w-sm text-muted">Thanks, {f.name.split(' ')[0]}. We usually reply within one working day.</p>
        <button onClick={() => { setF({ ...f, message: '' }); setState('idle'); }} className="mt-6 text-sm font-semibold text-brand">Send another message</button>
      </div>
    );
  }

  const err = (k: string) => errors[k] && <p className="mt-1.5 text-sm text-red-600">{errors[k]}</p>;

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="mb-1.5 block text-sm font-semibold">Name</label>
          <input id="c-name" className="tc-field" autoComplete="name" value={f.name} onChange={set('name')} aria-invalid={!!errors.name} />
          {err('name')}
        </div>
        <div>
          <label htmlFor="c-email" className="mb-1.5 block text-sm font-semibold">Email</label>
          <input id="c-email" type="email" inputMode="email" className="tc-field" autoComplete="email" value={f.email} onChange={set('email')} aria-invalid={!!errors.email} />
          {err('email')}
        </div>
        <div>
          <label htmlFor="c-phone" className="mb-1.5 block text-sm font-semibold">Phone <span className="font-normal text-muted">(optional)</span></label>
          <input id="c-phone" type="tel" inputMode="tel" className="tc-field" autoComplete="tel" value={f.phone} onChange={set('phone')} aria-invalid={!!errors.phone} />
          {err('phone')}
        </div>
        <div>
          <label htmlFor="c-subject" className="mb-1.5 block text-sm font-semibold">Subject</label>
          <select id="c-subject" className="tc-field" value={f.subject} onChange={set('subject')}>
            {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="c-msg" className="mb-1.5 block text-sm font-semibold">Message</label>
        <textarea id="c-msg" rows={5} maxLength={3000} className="tc-field resize-y" value={f.message} onChange={set('message')} aria-invalid={!!errors.message} />
        {err('message')}
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <input tabIndex={-1} autoComplete="off" value={f.company} onChange={set('company')} />
      </div>
      {state === 'error' && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{msg}</p>}
      <button type="submit" disabled={state === 'sending'} className="w-full rounded-full bg-brand px-8 py-3.5 font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark disabled:opacity-70 sm:w-auto">
        {state === 'sending' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
