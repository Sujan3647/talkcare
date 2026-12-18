import { NextResponse } from 'next/server';
import { clientIp, rateLimit, tooMany } from '../../../../lib/security';
import { db } from '../../../../lib/db';
import { SLOT_TIMES, isClosedDay, isValidSlot, parseISODate } from '../../../../lib/slots';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const rl = await rateLimit(`slots:${clientIp(req)}`, 60, 60_000);
  if (!rl.ok) return tooMany(rl.retryAfter);
  const date = new URL(req.url).searchParams.get('date') || '';
  if (!parseISODate(date)) return NextResponse.json({ error: 'Invalid date' }, { status: 400 });
  if (isClosedDay(date)) return NextResponse.json({ date, closed: true, slots: [] });
  try {
    const booked = new Set(await db().bookedTimes(date));
    const slots = SLOT_TIMES.map((time) => ({ time, available: isValidSlot(date, time) && !booked.has(time) }));
    return NextResponse.json({ date, closed: false, slots });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Could not load availability' }, { status: 500 });
  }
}
