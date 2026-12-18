import { NextResponse } from 'next/server';
import { guard } from '../../../lib/security';
import { db } from '../../../lib/db';
import { EMAIL_RE, clean, validPhone } from '../../../lib/validate';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  // 5 requests per 15 min per IP, same-origin only, max 8 KB.
  const g = await guard(req, { name: 'contact', limit: 5, windowMs: 900000, maxBytes: 8192 });
  if (g.res) return g.res;
  const body = g.body;
  if (clean(body.company)) return NextResponse.json({ ok: true });

  const m = {
    name: clean(body.name, 100),
    email: clean(body.email, 160).toLowerCase(),
    phone: clean(body.phone, 20),
    subject: clean(body.subject, 120),
    message: clean(body.message, 3000),
  };
  const errors: Record<string, string> = {};
  if (m.name.length < 2) errors.name = 'Please enter your name';
  if (!EMAIL_RE.test(m.email)) errors.email = 'Please enter a valid email';
  if (m.phone && !validPhone(m.phone)) errors.phone = 'Please enter a valid phone number';
  if (m.message.length < 10) errors.message = 'Please write a little more (at least 10 characters)';
  if (Object.keys(errors).length) return NextResponse.json({ error: 'Please check the highlighted fields', errors }, { status: 422 });

  try {
    await db().addMessage(m);
  } catch (e) {
    console.error('Failed to save message', e);
    return NextResponse.json({ error: 'We could not send your message. Please email us instead.' }, { status: 500 });
  }
  return NextResponse.json({ ok: true }, { status: 201 });
}
