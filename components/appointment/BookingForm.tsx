'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { services, sessionTypes, sessionModes } from '../../lib/services';
import { bookableDays, formatDate, formatTime, parseISODate } from '../../lib/slots';
import { EMAIL_RE, validPhone } from '../../lib/validate';
import { site } from '../../lib/site';
import { authEnabled } from '../../lib/supabase/config';
import { useAuthUser } from '../header/useAuthUser';

type Slot = { time: string; available: boolean };
type Errors = Record<string, string>;

const STEPS = ['Your needs', 'Date & time', 'Your details', 'Confirm'];
const AGE_GROUPS = ['Under 13', '13–17', '18–24', '25–34', '35–49', '50+'];
const LANGUAGES = ['English', 'Hindi', 'Hinglish', 'Bengali', 'Other'];

const modeIcons: Record<string, string> = {
  video: 'M23 7l-7 5 7 5V7zM1 5h15v14H1z',
  voice: 'M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.4 1.8.7 2.7a2 2 0 01-.5 2.1L8 9.8a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.7.7a2 2 0 011.7 2z',
  chat: 'M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z',
  'in-person': 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0zM12 13a3 3 0 100-6 3 3 0 000 6z',
};

function Check() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
  );
}

function FieldError({ msg }: { msg?: string }) {
  return msg ? <p className="mt-1.5 text-sm text-red-600">{msg}</p> : null;
}

function OptionCard({ selected, onClick, children, className = '' }: { selected: boolean; onClick: () => void; children: React.ReactNode; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`relative rounded-2xl border-2! p-4 text-left transition ${selected ? 'border-brand! bg-brand-light' : 'border-gray-200! bg-white hover:border-brand/40!'} ${className}`}
    >
      {selected && (
        <span className="absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-full bg-brand text-white"><Check /></span>
      )}
      {children}
    </button>
  );
}

export default function BookingForm() {
  const params = useSearchParams();
  const days = useMemo(() => bookableDays(), []);

  const [step, setStep] = useState(0);
  const [service, setService] = useState(() => {
    const s = params.get('service');
    return s && services.some((x) => x.slug === s) ? s : '';
  });
  const [concern, setConcern] = useState(params.get('concern') || '');
  const [sessionType, setSessionType] = useState(() => {
    const t = params.get('type');
    return t && sessionTypes.some((x) => x.id === t) ? t : 'individual';
  });
  const [mode, setMode] = useState('video');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [slotsError, setSlotsError] = useState('');
  const [form, setForm] = useState({ name: '', email: '', phone: '', ageGroup: '', language: 'English', firstTime: true, notes: '', consent: false, company: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [done, setDone] = useState<{ ref: string } | null>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const user = useAuthUser();

  // Pre-fill details for signed-in users (without overwriting anything typed).
  useEffect(() => {
    if (!user) return;
    const m = (user.user_metadata || {}) as { full_name?: string; name?: string; phone?: string };
    setForm((f) => ({
      ...f,
      name: f.name || m.full_name || m.name || '',
      email: f.email || user.email || '',
      phone: f.phone || m.phone || '',
    }));
  }, [user]);

  const selectedService = services.find((s) => s.slug === service);
  const selectedType = sessionTypes.find((t) => t.id === sessionType)!;
  const selectedMode = sessionModes.find((m) => m.id === mode)!;

  // Load availability whenever the date changes.
  useEffect(() => {
    if (!date) return;
    let cancelled = false;
    setSlots(null);
    setSlotsError('');
    fetch(`/api/appointments/slots?date=${date}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => !cancelled && setSlots(d.slots))
      .catch(() => !cancelled && setSlotsError('Could not load times. Please try again.'));
    return () => {
      cancelled = true;
    };
  }, [date]);

  // Pick the first day with a free slot by default.
  useEffect(() => {
    if (!date && days.length) setDate(days[0]);
  }, [date, days]);

  function go(to: number) {
    setStep(to);
    setErrors({});
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }

  function validate(s: number): Errors {
    const e: Errors = {};
    if (s === 0) {
      if (!service) e.service = 'Please choose an area, or pick “Not sure yet”.';
    }
    if (s === 1) {
      if (!date || !time) e.time = 'Please choose a date and an available time.';
    }
    if (s === 2) {
      if (form.name.trim().length < 2) e.name = 'Please enter your name';
      if (!EMAIL_RE.test(form.email.trim())) e.email = 'Please enter a valid email address';
      if (!validPhone(form.phone.trim())) e.phone = 'Please enter a valid phone number (10+ digits)';
      if (!form.consent) e.consent = 'Please accept to continue';
    }
    return e;
  }

  function next() {
    const e = validate(step);
    setErrors(e);
    if (Object.keys(e).length) return;
    go(step + 1);
  }

  async function submit() {
    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ service, concern, sessionType, mode, date, time, ...form }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || 'Something went wrong.');
        if (data.errors) {
          setErrors(data.errors);
          if (data.errors.time) {
            setTime('');
            setSlots(null);
            fetch(`/api/appointments/slots?date=${date}`).then((r) => r.json()).then((d) => setSlots(d.slots)).catch(() => {});
            go(1);
          } else if (data.errors.name || data.errors.email || data.errors.phone || data.errors.consent) go(2);
        }
        return;
      }
      setDone({ ref: data.ref });
      requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    } catch {
      setSubmitError('Network error — please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  }

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value }));

  /* ---------------- Success ---------------- */
  if (done) {
    const start = `${date.replace(/-/g, '')}T${time.replace(':', '')}00`;
    const endDate = new Date(`${date}T${time}:00Z`);
    endDate.setUTCMinutes(endDate.getUTCMinutes() + selectedType.duration);
    const end = endDate.toISOString().slice(0, 16).replace(/[-:]/g, '') + '00';
    const gcal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('TalkCare session')}&dates=${start}/${end}&ctz=Asia/Kolkata&details=${encodeURIComponent(`Booking ref ${done.ref}. ${selectedType.name} · ${selectedMode.name}`)}`;
    return (
      <div ref={topRef} className="mx-auto max-w-xl scroll-mt-28 rounded-[28px] bg-white p-6 text-center shadow-xl ring-1 ring-gray-100 sm:p-10">
        <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-brand-light text-brand">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl">Request received</h2>
        <p className="mt-3 text-muted">
          Thank you, {form.name.split(' ')[0]}. We&apos;ll confirm your session by email at <strong className="text-ink">{form.email}</strong> shortly.
        </p>
        <div className="my-6 rounded-2xl bg-[#F7FAFA] p-5 text-left text-sm">
          <div className="mb-3 flex items-center justify-between border-b border-gray-200! pb-3">
            <span className="text-muted">Booking reference</span>
            <span className="font-mono text-base font-bold tracking-wider text-brand">{done.ref}</span>
          </div>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
            <dt className="text-muted">When</dt><dd className="text-right font-medium">{formatDate(date)}, {formatTime(time)} IST</dd>
            <dt className="text-muted">Session</dt><dd className="text-right font-medium">{selectedType.name} · {selectedType.duration} min</dd>
            <dt className="text-muted">Format</dt><dd className="text-right font-medium">{selectedMode.name}</dd>
          </dl>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a href={gcal} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark">Add to Google Calendar</a>
          <Link href="/" className="inline-flex items-center justify-center rounded-full border-2! border-gray-200! px-6 py-2.5 font-semibold text-ink hover:border-ink!">Back to home</Link>
        </div>
        <p className="mt-6 text-xs text-muted">Need to change something? Reply to the confirmation email or <Link href="/contact" className="text-brand underline">contact us</Link> with your reference.</p>
      </div>
    );
  }

  /* ---------------- Summary (sidebar / review) ---------------- */
  const summary = (
    <dl className="space-y-3 text-sm">
      <div className="flex justify-between gap-4"><dt className="text-muted">Area</dt><dd className="text-right font-medium">{selectedService?.name || (service === 'not-sure' ? 'Not sure yet' : '—')}</dd></div>
      {concern && <div className="flex justify-between gap-4"><dt className="text-muted">Focus</dt><dd className="text-right font-medium">{concern}</dd></div>}
      <div className="flex justify-between gap-4"><dt className="text-muted">Session</dt><dd className="text-right font-medium">{selectedType.name} · {selectedType.duration} min</dd></div>
      <div className="flex justify-between gap-4"><dt className="text-muted">Format</dt><dd className="text-right font-medium">{selectedMode.name}</dd></div>
      <div className="flex justify-between gap-4"><dt className="text-muted">When</dt><dd className="text-right font-medium">{date && time ? `${formatDate(date, { weekday: 'short', day: 'numeric', month: 'short' })}, ${formatTime(time)}` : '—'}</dd></div>
    </dl>
  );

  return (
    <div ref={topRef} className="scroll-mt-28">
      {/* Progress */}
      <ol className="mb-8 grid grid-cols-4 gap-2" aria-label="Booking progress">
        {STEPS.map((label, i) => (
          <li key={label} className="min-w-0">
            <div className={`h-1.5 rounded-full transition-colors ${i <= step ? 'bg-brand' : 'bg-gray-200'}`} />
            <div className={`mt-2 flex items-center gap-1.5 text-xs font-semibold sm:text-sm ${i === step ? 'text-brand' : i < step ? 'text-ink' : 'text-gray-400'}`} aria-current={i === step ? 'step' : undefined}>
              <span className={`hidden h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] sm:grid ${i < step ? 'bg-brand text-white' : i === step ? 'border-2! border-brand!' : 'border-2! border-gray-300!'}`}>
                {i < step ? <Check /> : i + 1}
              </span>
              <span className="truncate">{label}</span>
            </div>
          </li>
        ))}
      </ol>

      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 rounded-[28px] bg-white p-5 shadow-sm ring-1 ring-gray-100 sm:p-8">
          {/* ---------- Step 1 ---------- */}
          {step === 0 && (
            <div className="space-y-9">
              <fieldset>
                <legend className="mb-1 text-lg font-bold">What would you like help with?</legend>
                <p className="mb-4 text-sm text-muted">Pick the closest match — you can explain more later.</p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {services.map((s) => (
                    <OptionCard key={s.slug} selected={service === s.slug} onClick={() => { setService(s.slug); setConcern(''); }} className="flex items-center gap-3 !p-3">
                      <img src={s.image} alt="" className="h-12 w-12 shrink-0 rounded-xl object-cover" />
                      <span className="min-w-0 pr-6">
                        <span className="block font-semibold leading-tight">{s.name}</span>
                        <span className="mt-0.5 block truncate text-xs text-muted">{s.short}</span>
                      </span>
                    </OptionCard>
                  ))}
                  <OptionCard selected={service === 'not-sure'} onClick={() => { setService('not-sure'); setConcern(''); }} className="flex items-center gap-3 !p-3">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-sun/30 text-xl font-bold text-ink">?</span>
                    <span className="min-w-0 pr-6">
                      <span className="block font-semibold leading-tight">Not sure yet</span>
                      <span className="mt-0.5 block text-xs text-muted">We&apos;ll help you work it out</span>
                    </span>
                  </OptionCard>
                </div>
                <FieldError msg={errors.service} />
              </fieldset>

              {selectedService && (
                <fieldset>
                  <legend className="mb-3 text-base font-bold">Anything specific? <span className="font-normal text-muted">(optional)</span></legend>
                  <div className="flex flex-wrap gap-2">
                    {selectedService.items.map((it) => (
                      <button
                        key={it.title}
                        type="button"
                        aria-pressed={concern === it.title}
                        onClick={() => setConcern(concern === it.title ? '' : it.title)}
                        className={`rounded-full border! px-4 py-2 text-sm font-medium transition ${concern === it.title ? 'border-brand! bg-brand text-white' : 'border-gray-300! bg-white text-ink hover:border-brand!'}`}
                      >
                        {it.title}
                      </button>
                    ))}
                  </div>
                </fieldset>
              )}

              <fieldset>
                <legend className="mb-3 text-lg font-bold">Who is the session for?</legend>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                  {sessionTypes.map((t) => (
                    <OptionCard key={t.id} selected={sessionType === t.id} onClick={() => setSessionType(t.id)}>
                      <span className="block pr-6 font-semibold">{t.name}</span>
                      <span className="mt-1 block text-xs leading-snug text-muted">{t.desc}</span>
                      <span className="mt-2 inline-block rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-brand ring-1 ring-brand/20">{t.duration} min</span>
                    </OptionCard>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="mb-3 text-lg font-bold">How would you like to meet?</legend>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  {sessionModes.map((m) => (
                    <OptionCard key={m.id} selected={mode === m.id} onClick={() => setMode(m.id)}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-2 text-brand"><path d={modeIcons[m.id]} /></svg>
                      <span className="block font-semibold">{m.name}</span>
                      <span className="mt-0.5 block text-xs text-muted">{m.desc}</span>
                    </OptionCard>
                  ))}
                </div>
              </fieldset>
            </div>
          )}

          {/* ---------- Step 2 ---------- */}
          {step === 1 && (
            <div>
              <h2 className="mb-1 text-lg font-bold">Pick a day</h2>
              <p className="mb-4 text-sm text-muted">Times are in India Standard Time (IST). We&apos;re closed on Sundays.</p>
              <div className="no-scrollbar -mx-5 flex snap-x gap-2.5 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8">
                {days.map((d) => {
                  const dt = parseISODate(d)!;
                  const selected = d === date;
                  return (
                    <button
                      key={d}
                      type="button"
                      onClick={() => { setDate(d); setTime(''); }}
                      aria-pressed={selected}
                      aria-label={formatDate(d)}
                      className={`flex w-[68px] shrink-0 snap-start flex-col items-center rounded-2xl border-2! py-3 transition ${selected ? 'border-brand! bg-brand text-white' : 'border-gray-200! bg-white hover:border-brand/50!'}`}
                    >
                      <span className={`text-[11px] font-semibold uppercase ${selected ? 'text-white/80' : 'text-muted'}`}>{dt.toLocaleDateString('en-IN', { weekday: 'short', timeZone: 'UTC' })}</span>
                      <span className="text-2xl font-bold leading-tight">{dt.getUTCDate()}</span>
                      <span className={`text-[11px] ${selected ? 'text-white/80' : 'text-muted'}`}>{dt.toLocaleDateString('en-IN', { month: 'short', timeZone: 'UTC' })}</span>
                    </button>
                  );
                })}
              </div>

              <h2 className="mb-3 mt-8 text-lg font-bold">Choose a time {date && <span className="font-normal text-muted">· {formatDate(date, { weekday: 'long', day: 'numeric', month: 'long' })}</span>}</h2>
              {slotsError && <p className="text-sm text-red-600">{slotsError}</p>}
              {!slots && !slotsError && (
                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-5" aria-busy="true">
                  {Array.from({ length: 10 }).map((_, i) => <div key={i} className="h-12 animate-pulse rounded-xl bg-gray-100" />)}
                </div>
              )}
              {slots && (
                slots.some((s) => s.available) ? (
                  <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-5">
                    {slots.map((s) => (
                      <button
                        key={s.time}
                        type="button"
                        disabled={!s.available}
                        onClick={() => setTime(s.time)}
                        aria-pressed={time === s.time}
                        className={`h-12 rounded-xl border-2! text-sm font-semibold transition ${
                          !s.available ? 'cursor-not-allowed border-gray-100! bg-gray-50 text-gray-300 line-through'
                          : time === s.time ? 'border-brand! bg-brand text-white' : 'border-gray-200! bg-white text-ink hover:border-brand!'
                        }`}
                      >
                        {formatTime(s.time)}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="rounded-xl bg-[#F7FAFA] p-4 text-sm text-muted">No times left on this day — please pick another date.</p>
                )
              )}
              <FieldError msg={errors.time} />
            </div>
          )}

          {/* ---------- Step 3 ---------- */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-bold">Your details</h2>
                <p className="mt-1 text-sm text-muted">Only your counsellor and our care team will see this.</p>
                {authEnabled && user === null && (
                  <p className="mt-3 rounded-xl bg-brand-light px-4 py-3 text-sm text-ink">
                    Have an account? <Link href="/login?next=/appointment" className="font-semibold text-brand underline">Log in</Link> to track this booking — or continue as a guest.
                  </p>
                )}
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="bk-name" className="mb-1.5 block text-sm font-semibold">Full name</label>
                  <input id="bk-name" className="tc-field" autoComplete="name" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} />
                  <FieldError msg={errors.name} />
                </div>
                <div>
                  <label htmlFor="bk-email" className="mb-1.5 block text-sm font-semibold">Email</label>
                  <input id="bk-email" type="email" inputMode="email" className="tc-field" autoComplete="email" value={form.email} onChange={set('email')} aria-invalid={!!errors.email} />
                  <FieldError msg={errors.email} />
                </div>
                <div>
                  <label htmlFor="bk-phone" className="mb-1.5 block text-sm font-semibold">Phone / WhatsApp</label>
                  <input id="bk-phone" type="tel" inputMode="tel" className="tc-field" autoComplete="tel" placeholder="+91" value={form.phone} onChange={set('phone')} aria-invalid={!!errors.phone} />
                  <FieldError msg={errors.phone} />
                </div>
                <div>
                  <label htmlFor="bk-age" className="mb-1.5 block text-sm font-semibold">Age group <span className="font-normal text-muted">(optional)</span></label>
                  <select id="bk-age" className="tc-field" value={form.ageGroup} onChange={set('ageGroup')}>
                    <option value="">Prefer not to say</option>
                    {AGE_GROUPS.map((a) => <option key={a}>{a}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="bk-lang" className="mb-1.5 block text-sm font-semibold">Preferred language</label>
                  <select id="bk-lang" className="tc-field" value={form.language} onChange={set('language')}>
                    {LANGUAGES.map((l) => <option key={l}>{l}</option>)}
                  </select>
                </div>
              </div>

              <fieldset>
                <legend className="mb-2 text-sm font-semibold">Have you had counselling before?</legend>
                <div className="flex gap-3">
                  {[{ v: true, l: 'No, first time' }, { v: false, l: 'Yes, I have' }].map((o) => (
                    <button key={o.l} type="button" aria-pressed={form.firstTime === o.v} onClick={() => setForm((f) => ({ ...f, firstTime: o.v }))}
                      className={`flex-1 rounded-xl border-2! px-4 py-3 text-sm font-semibold transition ${form.firstTime === o.v ? 'border-brand! bg-brand-light text-brand' : 'border-gray-200! text-ink hover:border-brand/40!'}`}>
                      {o.l}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div>
                <label htmlFor="bk-notes" className="mb-1.5 block text-sm font-semibold">Anything you&apos;d like us to know? <span className="font-normal text-muted">(optional)</span></label>
                <textarea id="bk-notes" rows={4} maxLength={1500} className="tc-field resize-y" placeholder="Share as much or as little as you're comfortable with." value={form.notes} onChange={set('notes')} />
              </div>

              {/* Honeypot */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="bk-company">Company</label>
                <input id="bk-company" tabIndex={-1} autoComplete="off" value={form.company} onChange={set('company')} />
              </div>

              <div>
                <label className="flex cursor-pointer items-start gap-3 text-sm">
                  <input type="checkbox" checked={form.consent} onChange={set('consent')} className="mt-0.5 h-5 w-5 shrink-0 accent-[#2C7A7B]" aria-invalid={!!errors.consent} />
                  <span className="text-[#4A5568]">I agree to the <Link href="/terms" target="_blank" className="text-brand underline">terms</Link> and <Link href="/privacy" target="_blank" className="text-brand underline">privacy policy</Link>, and understand TalkCare is not an emergency service.</span>
                </label>
                <FieldError msg={errors.consent} />
              </div>
            </div>
          )}

          {/* ---------- Step 4 ---------- */}
          {step === 3 && (
            <div>
              <h2 className="text-lg font-bold">Review your booking</h2>
              <p className="mt-1 mb-5 text-sm text-muted">Check everything looks right, then confirm.</p>
              <div className="space-y-4">
                <div className="rounded-2xl bg-[#F7FAFA] p-5">
                  <div className="mb-3 flex items-center justify-between"><h3 className="text-base font-bold">Session</h3><button type="button" onClick={() => go(0)} className="text-sm font-semibold text-brand">Edit</button></div>
                  {summary}
                </div>
                <div className="rounded-2xl bg-[#F7FAFA] p-5">
                  <div className="mb-3 flex items-center justify-between"><h3 className="text-base font-bold">Your details</h3><button type="button" onClick={() => go(2)} className="text-sm font-semibold text-brand">Edit</button></div>
                  <dl className="space-y-3 text-sm">
                    <div className="flex justify-between gap-4"><dt className="text-muted">Name</dt><dd className="text-right font-medium">{form.name}</dd></div>
                    <div className="flex justify-between gap-4"><dt className="text-muted">Email</dt><dd className="min-w-0 break-all text-right font-medium">{form.email}</dd></div>
                    <div className="flex justify-between gap-4"><dt className="text-muted">Phone</dt><dd className="text-right font-medium">{form.phone}</dd></div>
                    <div className="flex justify-between gap-4"><dt className="text-muted">Language</dt><dd className="text-right font-medium">{form.language}</dd></div>
                  </dl>
                </div>
              </div>
              {submitError && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{submitError}</p>}
            </div>
          )}

          {/* Nav buttons */}
          <div className="mt-8 flex items-center justify-between gap-3 border-t border-gray-100! pt-6">
            {step > 0 ? (
              <button type="button" onClick={() => go(step - 1)} className="rounded-full px-5 py-3 font-semibold text-ink hover:bg-gray-100">← Back</button>
            ) : <span />}
            {step < 3 ? (
              <button type="button" onClick={next} className="rounded-full bg-brand px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark">
                Continue
              </button>
            ) : (
              <button type="button" onClick={submit} disabled={submitting} className="rounded-full bg-brand px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark disabled:cursor-wait disabled:opacity-70">
                {submitting ? 'Booking…' : 'Confirm booking'}
              </button>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
          <div className="hidden rounded-[24px] bg-white p-6 shadow-sm ring-1 ring-gray-100 lg:block">
            <h3 className="text-base mb-4 font-bold">Your booking</h3>
            {summary}
          </div>
          <div className="rounded-[24px] bg-brand-light p-6 text-sm">
            <h3 className="text-base mb-3 font-bold text-ink">What to expect</h3>
            <ul className="space-y-2.5 text-[#4A5568]">
              <li className="flex gap-2.5"><span className="text-brand"><Check /></span>Confirmation by email within a few hours</li>
              <li className="flex gap-2.5"><span className="text-brand"><Check /></span>Matched with a counsellor for your concern</li>
              <li className="flex gap-2.5"><span className="text-brand"><Check /></span>100% confidential, judgement-free</li>
              <li className="flex gap-2.5"><span className="text-brand"><Check /></span>Video, voice, chat or in-person sessions</li>
            </ul>
          </div>
          <div className="rounded-[24px] border! border-[#F6E3A8]! bg-[#FFF8E6] p-5 text-sm text-[#744210]">
            <strong>Need help right now?</strong> Call <a href={`tel:${site.crisis.emergency}`} className="font-bold underline">{site.crisis.emergency}</a> or Tele-MANAS <a href={`tel:${site.crisis.teleManas}`} className="font-bold underline">{site.crisis.teleManas}</a> (free, 24×7).
          </div>
        </aside>
      </div>
    </div>
  );
}
