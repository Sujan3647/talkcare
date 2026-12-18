export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Accepts Indian and international numbers: 10–15 digits, optional +, spaces, dashes.
export const PHONE_RE = /^\+?[\d\s-]{10,17}$/;

export function clean(v: unknown, max = 200) {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

export function phoneDigits(v: string) {
  return v.replace(/\D/g, '').length;
}

export function validPhone(v: string) {
  const n = phoneDigits(v);
  return PHONE_RE.test(v) && n >= 10 && n <= 15;
}
