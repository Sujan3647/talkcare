// Shared between the browser and the server so both agree on availability.
// All times are India Standard Time (UTC+5:30).

export const SLOT_TIMES = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'];
export const CLOSED_WEEKDAYS = [0]; // Sunday
export const BOOKING_WINDOW_DAYS = 30;
export const MIN_NOTICE_MINUTES = 60;

const IST_OFFSET_MS = 330 * 60 * 1000;

/** A Date whose UTC fields read as the current IST wall-clock time. */
export function nowIST() {
  return new Date(Date.now() + IST_OFFSET_MS);
}

export function toISODate(d: Date) {
  return d.toISOString().slice(0, 10);
}

export function todayIST() {
  return toISODate(nowIST());
}

export function parseISODate(s: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const d = new Date(s + 'T00:00:00Z');
  return isNaN(d.getTime()) || toISODate(d) !== s ? null : d;
}

export function isClosedDay(date: string) {
  const d = parseISODate(date);
  return !d || CLOSED_WEEKDAYS.includes(d.getUTCDay());
}

/** Upcoming bookable days (IST), skipping closed weekdays. */
export function bookableDays(count = BOOKING_WINDOW_DAYS) {
  const days: string[] = [];
  const start = parseISODate(todayIST())!;
  for (let i = 0; i < count; i++) {
    const d = new Date(start.getTime() + i * 86400000);
    const iso = toISODate(d);
    if (!isClosedDay(iso)) days.push(iso);
  }
  return days;
}

export function isPastSlot(date: string, time: string) {
  const slot = new Date(`${date}T${time}:00Z`).getTime(); // IST wall clock as UTC fields
  return slot - nowIST().getTime() < MIN_NOTICE_MINUTES * 60000;
}

export function isValidSlot(date: string, time: string) {
  if (!SLOT_TIMES.includes(time) || isClosedDay(date)) return false;
  const d = parseISODate(date)!;
  const last = parseISODate(todayIST())!.getTime() + BOOKING_WINDOW_DAYS * 86400000;
  return d.getTime() < last && !isPastSlot(date, time);
}

export function formatTime(t: string) {
  const [h, m] = t.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${suffix}`;
}

export function formatDate(date: string, opts: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) {
  const d = parseISODate(date);
  return d ? d.toLocaleDateString('en-IN', { ...opts, timeZone: 'UTC' }) : date;
}
