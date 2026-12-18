import { NextResponse } from 'next/server';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/* ───────────── Rate limiting ─────────────
   Sliding window. When Supabase is configured the counts live in the database
   (supabase/rate-limits.sql), so limits hold across every server instance —
   important on Vercel, where many instances run at once. Without Supabase, or
   if the database can't be reached, an in-memory counter is used instead. */

type Bucket = number[]; // request timestamps (ms)
const hits = new Map<string, Bucket>();
let lastSweep = Date.now();

function sweep(now: number) {
  if (now - lastSweep < 60_000) return;
  lastSweep = now;
  for (const [k, b] of hits) if (!b.length || now - b[b.length - 1] > 60 * 60_000) hits.delete(k);
}

/** In-memory check; returns seconds to wait (0 = allowed). */
function memHit(key: string, limit: number, windowMs: number, record: boolean) {
  const now = Date.now();
  sweep(now);
  const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return Math.ceil((windowMs - (now - recent[0])) / 1000);
  }
  if (record) recent.push(now);
  hits.set(key, recent);
  return 0;
}

let sb: SupabaseClient | null | undefined;
function store() {
  if (sb !== undefined) return sb;
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  sb = url && key ? createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } }) : null;
  return sb;
}

async function hit(key: string, limit: number, windowMs: number, record: boolean) {
  const local = memHit(key, limit, windowMs, record); // always kept as a backup
  const client = store();
  if (!client) return local;
  const { data, error } = await client.rpc('rl_hit', { p_key: key, p_limit: limit, p_window_ms: windowMs, p_record: record });
  if (error || typeof data !== 'number') {
    console.error('Rate limit store unavailable, using in-memory limit', error?.message);
    return local;
  }
  return data;
}

/** Records one hit for `key`; returns whether it is within `limit` per `windowMs`. */
export async function rateLimit(key: string, limit: number, windowMs: number) {
  const retryAfter = await hit(key, limit, windowMs, true);
  return { ok: retryAfter === 0, retryAfter };
}

/** Checks a limit without recording a hit (used for login lockouts). Returns seconds to wait, 0 if allowed. */
export async function isLimited(key: string, limit: number, windowMs: number) {
  return hit(key, limit, windowMs, false);
}

export async function clearLimit(key: string) {
  hits.delete(key);
  const client = store();
  if (client) await client.rpc('rl_clear', { p_key: key }).then(({ error }) => error && console.error('rl_clear failed', error.message));
}

export function clientIp(req: Request) {
  const fwd = req.headers.get('x-forwarded-for');
  return (fwd?.split(',')[0] || req.headers.get('x-real-ip') || 'local').trim().slice(0, 64);
}

export function tooMany(retryAfter: number, message = 'Too many requests. Please wait a little and try again.') {
  return NextResponse.json({ error: message }, { status: 429, headers: { 'Retry-After': String(retryAfter) } });
}

/* ───────────── Same-origin check (CSRF) ─────────────
   Browsers always send Origin on cross-site POST/PATCH. Rejecting requests
   whose Origin isn't this site stops other websites submitting forms or
   acting as a logged-in user. */
export function sameOrigin(req: Request) {
  const origin = req.headers.get('origin');
  if (!origin) return !!req.headers.get('x-admin-key') || req.headers.get('sec-fetch-site') !== 'cross-site';
  try {
    const host = req.headers.get('x-forwarded-host') || req.headers.get('host');
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/* ───────────── Body parsing with a size cap ───────────── */
export class BadRequest extends Error {
  constructor(message: string, public status = 400) {
    super(message);
  }
}

export async function readJson(req: Request, maxBytes: number): Promise<Record<string, unknown>> {
  const declared = Number(req.headers.get('content-length') || 0);
  if (declared > maxBytes) throw new BadRequest('Request too large', 413);
  if (!(req.headers.get('content-type') || '').includes('application/json')) throw new BadRequest('Expected JSON', 415);
  const text = await req.text();
  if (Buffer.byteLength(text) > maxBytes) throw new BadRequest('Request too large', 413);
  try {
    const v = JSON.parse(text);
    if (!v || typeof v !== 'object' || Array.isArray(v)) throw new Error();
    return v;
  } catch {
    throw new BadRequest('Invalid JSON');
  }
}

/**
 * One-line protection for a mutating API route: same-origin, rate limit, and
 * size-capped JSON parsing. Returns either the parsed body or a response.
 */
export async function guard(
  req: Request,
  opts: { name: string; limit: number; windowMs: number; maxBytes: number; key?: string },
): Promise<{ body: Record<string, unknown>; res?: undefined } | { res: NextResponse; body?: undefined }> {
  if (!sameOrigin(req)) return { res: NextResponse.json({ error: 'Forbidden' }, { status: 403 }) };
  const rl = await rateLimit(`${opts.name}:${opts.key || clientIp(req)}`, opts.limit, opts.windowMs);
  if (!rl.ok) return { res: tooMany(rl.retryAfter) };
  try {
    return { body: await readJson(req, opts.maxBytes) };
  } catch (e) {
    const err = e instanceof BadRequest ? e : new BadRequest('Invalid request');
    return { res: NextResponse.json({ error: err.message }, { status: err.status }) };
  }
}
