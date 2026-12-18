// Data access for the whole app. Uses Supabase when SUPABASE_URL and
// SUPABASE_SERVICE_ROLE_KEY are set, otherwise a local JSON file (handy for
// development). Server-only: never import this from a 'use client' file.
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { store, newId, bookingRef, type Appointment, type AppointmentStatus } from './store';

export type { Appointment, AppointmentStatus };
export type ContactMessage = { id: string; createdAt: string; name: string; email: string; phone: string; subject: string; message: string };
export type NewAppointment = Omit<Appointment, 'id' | 'ref' | 'createdAt' | 'status'>;
export type NewMessage = Omit<ContactMessage, 'id' | 'createdAt'>;

export class SlotTakenError extends Error {}

interface Db {
  kind: 'supabase' | 'file';
  bookedTimes(date: string): Promise<string[]>;
  createAppointment(a: NewAppointment): Promise<Appointment>;
  listAppointments(): Promise<Appointment[]>;
  listAppointmentsForUser(userId: string): Promise<Appointment[]>;
  getAppointment(id: string): Promise<Appointment | null>;
  setAppointmentStatus(id: string, status: AppointmentStatus): Promise<boolean>;
  addMessage(m: NewMessage): Promise<void>;
  listMessages(): Promise<ContactMessage[]>;
  addSubscriber(email: string): Promise<void>;
}

/* ───────────── Supabase ───────────── */

type AppointmentRow = {
  id: string; ref: string; created_at: string; status: AppointmentStatus; service: string; concern: string;
  session_type: string; mode: string; date: string; time: string; name: string; email: string; phone: string;
  age_group: string; language: string; first_time: boolean; notes: string; user_id: string | null;
};

const fromRow = (r: AppointmentRow): Appointment => ({
  id: r.id, ref: r.ref, createdAt: r.created_at, status: r.status, service: r.service, concern: r.concern,
  sessionType: r.session_type, mode: r.mode, date: r.date, time: r.time, name: r.name, email: r.email,
  phone: r.phone, ageGroup: r.age_group, language: r.language, firstTime: r.first_time, notes: r.notes,
  userId: r.user_id,
});

function supabaseDb(sb: SupabaseClient): Db {
  const fail = (what: string, e: { message: string }) => new Error(`Supabase ${what}: ${e.message}`);
  return {
    kind: 'supabase',
    async bookedTimes(date) {
      const { data, error } = await sb.from('appointments').select('time').eq('date', date).neq('status', 'cancelled');
      if (error) throw fail('bookedTimes', error);
      return data.map((r) => r.time as string);
    },
    async createAppointment(a) {
      // Retry only on the (astronomically rare) booking-ref collision.
      for (let attempt = 0; attempt < 3; attempt++) {
        const { data, error } = await sb
          .from('appointments')
          .insert({
            ref: bookingRef(), service: a.service, concern: a.concern, session_type: a.sessionType, mode: a.mode,
            date: a.date, time: a.time, name: a.name, email: a.email, phone: a.phone, age_group: a.ageGroup,
            language: a.language, first_time: a.firstTime, notes: a.notes, user_id: a.userId ?? null,
          })
          .select()
          .single();
        if (!error) return fromRow(data as AppointmentRow);
        if (error.code === '23505' && /active_slot/.test(error.message)) throw new SlotTakenError();
        if (error.code === '23505' && /ref/.test(error.message)) continue;
        throw fail('createAppointment', error);
      }
      throw new Error('Could not generate a unique booking reference');
    },
    async listAppointments() {
      const { data, error } = await sb.from('appointments').select('*').order('date').order('time');
      if (error) throw fail('listAppointments', error);
      return (data as AppointmentRow[]).map(fromRow);
    },
    async listAppointmentsForUser(userId) {
      const { data, error } = await sb.from('appointments').select('*').eq('user_id', userId).order('date').order('time');
      if (error) throw fail('listAppointmentsForUser', error);
      return (data as AppointmentRow[]).map(fromRow);
    },
    async getAppointment(id) {
      const { data, error } = await sb.from('appointments').select('*').eq('id', id).maybeSingle();
      if (error) throw fail('getAppointment', error);
      return data ? fromRow(data as AppointmentRow) : null;
    },
    async setAppointmentStatus(id, status) {
      const { data, error } = await sb.from('appointments').update({ status }).eq('id', id).select('id');
      if (error) {
        if (error.code === '23505') throw new SlotTakenError(); // re-activating a cancelled booking whose slot was re-booked
        throw fail('setAppointmentStatus', error);
      }
      return data.length > 0;
    },
    async addMessage(m) {
      const { error } = await sb.from('contact_messages').insert(m);
      if (error) throw fail('addMessage', error);
    },
    async listMessages() {
      const { data, error } = await sb.from('contact_messages').select('*').order('created_at', { ascending: false });
      if (error) throw fail('listMessages', error);
      return data.map((r) => ({ id: r.id, createdAt: r.created_at, name: r.name, email: r.email, phone: r.phone, subject: r.subject, message: r.message }));
    },
    async addSubscriber(email) {
      const { error } = await sb.from('subscribers').upsert({ email }, { onConflict: 'email', ignoreDuplicates: true });
      if (error) throw fail('addSubscriber', error);
    },
  };
}

/* ───────────── Local JSON file (development fallback) ───────────── */

const fileDb: Db = {
  kind: 'file',
  async bookedTimes(date) {
    return (await store.list<Appointment>('appointments')).filter((a) => a.date === date && a.status !== 'cancelled').map((a) => a.time);
  },
  async createAppointment(a) {
    const appt: Appointment = { id: newId(), ref: bookingRef(), createdAt: new Date().toISOString(), status: 'pending', ...a };
    await store.update<Appointment>('appointments', (list) => {
      if (list.some((x) => x.date === a.date && x.time === a.time && x.status !== 'cancelled')) throw new SlotTakenError();
      return [...list, appt];
    });
    return appt;
  },
  async listAppointments() {
    return (await store.list<Appointment>('appointments')).sort((x, y) => (x.date + x.time).localeCompare(y.date + y.time));
  },
  async listAppointmentsForUser(userId) {
    return (await fileDb.listAppointments()).filter((a) => a.userId === userId);
  },
  async getAppointment(id) {
    return (await store.list<Appointment>('appointments')).find((a) => a.id === id) || null;
  },
  async setAppointmentStatus(id, status) {
    let found = false;
    await store.update<Appointment>('appointments', (list) => {
      const target = list.find((a) => a.id === id);
      if (!target) return list;
      found = true;
      if (status !== 'cancelled' && list.some((x) => x.id !== id && x.date === target.date && x.time === target.time && x.status !== 'cancelled')) {
        throw new SlotTakenError();
      }
      return list.map((a) => (a.id === id ? { ...a, status } : a));
    });
    return found;
  },
  async addMessage(m) {
    await store.update<ContactMessage>('messages', (list) => [...list, { id: newId(), createdAt: new Date().toISOString(), ...m }]);
  },
  async listMessages() {
    return (await store.list<ContactMessage>('messages')).reverse();
  },
  async addSubscriber(email) {
    await store.update<{ email: string; createdAt: string }>('subscribers', (list) =>
      list.some((s) => s.email === email) ? list : [...list, { email, createdAt: new Date().toISOString() }],
    );
  },
};

let cached: Db | undefined;

export function db(): Db {
  if (cached) return cached;
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (url && key) {
    cached = supabaseDb(createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } }));
  } else {
    if (process.env.NODE_ENV === 'production' && process.env.VERCEL) {
      console.warn('[talkcare] Supabase env vars missing — falling back to file storage, which does not persist on Vercel.');
    }
    cached = fileDb;
  }
  return cached;
}
