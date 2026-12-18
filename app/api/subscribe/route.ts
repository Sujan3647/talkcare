import { NextResponse } from 'next/server';
import { guard } from '../../../lib/security';
import { db } from '../../../lib/db';
import { EMAIL_RE, clean } from '../../../lib/validate';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const g = await guard(req, { name: 'subscribe', limit: 5, windowMs: 15 * 60000, maxBytes: 1024 });
  if (g.res) return g.res;
  const email = clean(g.body.email, 160).toLowerCase();
  if (!EMAIL_RE.test(email)) return NextResponse.json({ error: 'Please enter a valid email address' }, { status: 422 });
  try {
    await db().addSubscriber(email);
  } catch (e) {
    console.error('Failed to save subscriber', e);
    return NextResponse.json({ error: 'Could not subscribe right now. Please try later.' }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
