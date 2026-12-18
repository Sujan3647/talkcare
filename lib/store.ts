import { promises as fs } from 'fs';
import path from 'path';
import crypto from 'crypto';

// Simple JSON-file storage. Works on any Node server (`next start`, a VPS,
// Render, Railway…). On read-only/serverless hosts such as Vercel, swap these
// functions for a database — the rest of the app only uses this module.
const DATA_DIR = process.env.TALKCARE_DATA_DIR || path.join(process.cwd(), 'data');

let queue: Promise<unknown> = Promise.resolve();
function serialize<T>(fn: () => Promise<T>): Promise<T> {
  const next = queue.then(fn, fn);
  queue = next.catch(() => undefined);
  return next;
}

async function readList<T>(name: string): Promise<T[]> {
  try {
    return JSON.parse(await fs.readFile(path.join(DATA_DIR, `${name}.json`), 'utf8')) as T[];
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw e;
  }
}

async function writeList<T>(name: string, list: T[]) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const file = path.join(DATA_DIR, `${name}.json`);
  const tmp = `${file}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(list, null, 2));
  await fs.rename(tmp, file);
}

export const store = {
  list<T>(name: string) {
    return serialize(() => readList<T>(name));
  },
  /** Read-modify-write under a lock. Return the new list. */
  update<T>(name: string, fn: (list: T[]) => T[] | Promise<T[]>) {
    return serialize(async () => {
      const list = await fn(await readList<T>(name));
      await writeList(name, list);
      return list;
    });
  },
};

export function newId() {
  return crypto.randomUUID();
}

export function bookingRef() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = crypto.randomBytes(6);
  return 'TC-' + Array.from(bytes, (b) => alphabet[b % alphabet.length]).join('');
}

export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export type Appointment = {
  id: string;
  ref: string;
  createdAt: string;
  status: AppointmentStatus;
  service: string;
  concern: string;
  sessionType: string;
  mode: string;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  ageGroup: string;
  language: string;
  firstTime: boolean;
  notes: string;
  userId?: string | null; // set when booked while signed in
};
