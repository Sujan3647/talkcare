import { NextResponse } from 'next/server';
import { guard } from '../../../../lib/security';
import { db } from '../../../../lib/db';
import { currentUser } from '../../../../lib/supabase/server';
import { isPastSlot } from '../../../../lib/slots';

export const dynamic = 'force-dynamic';

// Signed-in users can cancel their own upcoming appointments.
export async function PATCH(req: Request) {
  const user = await currentUser().catch(() => null);
  if (!user) return NextResponse.json({ error: 'Please log in again.' }, { status: 401 });

  const g = await guard(req, { name: 'account', key: user.id, limit: 20, windowMs: 10 * 60000, maxBytes: 512 });
  if (g.res) return g.res;
  const id = g.body.id;
  if (typeof id !== 'string') return NextResponse.json({ error: 'Invalid request' }, { status: 400 });

  const appt = await db().getAppointment(id);
  if (!appt || appt.userId !== user.id) return NextResponse.json({ error: 'Appointment not found' }, { status: 404 });
  if (appt.status === 'cancelled' || appt.status === 'completed') return NextResponse.json({ error: 'This appointment can no longer be cancelled.' }, { status: 409 });
  if (isPastSlot(appt.date, appt.time)) return NextResponse.json({ error: 'This appointment is starting soon — please contact us to cancel.' }, { status: 409 });

  await db().setAppointmentStatus(id, 'cancelled');
  return NextResponse.json({ ok: true });
}
