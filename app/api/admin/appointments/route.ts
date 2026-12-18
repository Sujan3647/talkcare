import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { db, SlotTakenError, type AppointmentStatus } from '../../../../lib/db';
import { clearLimit, clientIp, isLimited, rateLimit, readJson, sameOrigin, tooMany } from '../../../../lib/security';

export const dynamic = 'force-dynamic';

const STATUSES: AppointmentStatus[] = ['pending', 'confirmed', 'completed', 'cancelled'];

function authorised(req: Request) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  const a = crypto.createHash('sha256').update(req.headers.get('x-admin-key') || '').digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

// Brute-force protection: 5 wrong passwords per IP → locked out for 15 minutes.
const FAIL_LIMIT = 5;
const FAIL_WINDOW = 15 * 60_000;
// Site-wide cap: even if an attacker fakes a new IP for every try, only 30 wrong
// passwords per hour are accepted in total across everyone.
const GLOBAL_FAIL_LIMIT = 30;
const GLOBAL_FAIL_WINDOW = 60 * 60_000;

/** Returns a response to send if the request must be refused, else null. */
async function check(req: Request) {
  const key = `adminfail:${clientIp(req)}`;
  const locked = (await isLimited(key, FAIL_LIMIT, FAIL_WINDOW)) || (await isLimited('adminfail:all', GLOBAL_FAIL_LIMIT, GLOBAL_FAIL_WINDOW));
  if (locked) return tooMany(locked, `Too many wrong passwords. Try again in ${Math.ceil(locked / 60)} minutes.`);
  if (!authorised(req)) {
    if (process.env.ADMIN_PASSWORD) {
      await rateLimit(key, FAIL_LIMIT, FAIL_WINDOW);
      await rateLimit('adminfail:all', GLOBAL_FAIL_LIMIT, GLOBAL_FAIL_WINDOW);
    }
    return deny();
  }
  await clearLimit(key);
  return null;
}

function deny() {
  const configured = !!process.env.ADMIN_PASSWORD;
  return NextResponse.json(
    { error: configured ? 'Wrong password' : 'Admin access is disabled. Set ADMIN_PASSWORD in .env.local and restart the server.' },
    { status: configured ? 401 : 503 },
  );
}

export async function GET(req: Request) {
  const refused = await check(req);
  if (refused) return refused;
  try {
    const [appointments, messages] = await Promise.all([db().listAppointments(), db().listMessages()]);
    return NextResponse.json({ appointments, messages, backend: db().kind });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Could not load data' }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const refused = await check(req);
  if (refused) return refused;
  const { id, status } = await readJson(req, 1024).catch(() => ({}) as Record<string, unknown>);
  if (typeof id !== 'string' || !STATUSES.includes(status as AppointmentStatus)) return NextResponse.json({ error: 'Invalid update' }, { status: 400 });
  try {
    const found = await db().setAppointmentStatus(id, status as AppointmentStatus);
    return found ? NextResponse.json({ ok: true }) : NextResponse.json({ error: 'Not found' }, { status: 404 });
  } catch (e) {
    if (e instanceof SlotTakenError) return NextResponse.json({ error: 'That slot has been re-booked by someone else.' }, { status: 409 });
    console.error(e);
    return NextResponse.json({ error: 'Could not update' }, { status: 500 });
  }
}
