import { NextResponse } from 'next/server';
import { guard } from '../../../lib/security';
import { db, SlotTakenError } from '../../../lib/db';
import { currentUser } from '../../../lib/supabase/server';
import { isValidSlot } from '../../../lib/slots';
import { services, sessionTypes, sessionModes } from '../../../lib/services';
import { EMAIL_RE, clean, validPhone } from '../../../lib/validate';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  // 5 requests per 15 min per IP, same-origin only, max 8 KB.
  const g = await guard(req, { name: 'book', limit: 5, windowMs: 900000, maxBytes: 8192 });
  if (g.res) return g.res;
  const body = g.body;

  // Honeypot: real people never fill this hidden field.
  if (clean(body.company)) return NextResponse.json({ ok: true, ref: 'TC-RECEIVED' });

  const a = {
    service: clean(body.service, 60),
    concern: clean(body.concern, 120),
    sessionType: clean(body.sessionType, 30),
    mode: clean(body.mode, 30),
    date: clean(body.date, 10),
    time: clean(body.time, 5),
    name: clean(body.name, 100),
    email: clean(body.email, 160).toLowerCase(),
    phone: clean(body.phone, 20),
    ageGroup: clean(body.ageGroup, 20),
    language: clean(body.language, 30),
    firstTime: body.firstTime !== false,
    notes: clean(body.notes, 1500),
  };

  const errors: Record<string, string> = {};
  if (!services.some((s) => s.slug === a.service) && a.service !== 'not-sure') errors.service = 'Choose what you need help with';
  if (!sessionTypes.some((t) => t.id === a.sessionType)) errors.sessionType = 'Choose a session type';
  if (!sessionModes.some((m) => m.id === a.mode)) errors.mode = 'Choose how you want to meet';
  if (!isValidSlot(a.date, a.time)) errors.time = 'Choose an available date and time';
  if (a.name.length < 2) errors.name = 'Please enter your name';
  if (!EMAIL_RE.test(a.email)) errors.email = 'Please enter a valid email';
  if (!validPhone(a.phone)) errors.phone = 'Please enter a valid phone number';
  if (body.consent !== true) errors.consent = 'Please accept to continue';
  if (Object.keys(errors).length) return NextResponse.json({ error: 'Please check the highlighted fields', errors }, { status: 422 });

  let ref: string;
  try {
    const user = await currentUser().catch(() => null);
    ref = (await db().createAppointment({ ...a, userId: user?.id ?? null })).ref;
  } catch (e) {
    if (e instanceof SlotTakenError) {
      return NextResponse.json({ error: 'Sorry, that time was just booked. Please pick another slot.', errors: { time: 'Slot no longer available' } }, { status: 409 });
    }
    console.error('Failed to save appointment', e);
    return NextResponse.json({ error: 'We could not save your booking. Please try again or contact us.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true, ref }, { status: 201 });
}
