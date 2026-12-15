import 'server-only';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

export const COOKIE = 'jarts_admin';
const TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

export function adminEnabled(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.length >= 8);
}

function key(): string {
  return `${process.env.ADMIN_SESSION_SECRET || ''}::${process.env.ADMIN_PASSWORD || ''}`;
}

function sign(payload: string): string {
  return createHmac('sha256', key()).update(payload).digest('hex');
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

/** Up to two accepted passwords (ADMIN_PASSWORD and the optional ADMIN_PASSWORD_2); both come from server env vars. */
export function checkPassword(input: string): boolean {
  if (!adminEnabled()) return false;
  const accepted = [process.env.ADMIN_PASSWORD, process.env.ADMIN_PASSWORD_2].filter((p): p is string => Boolean(p && p.length >= 8));
  // Compare HMACs so length differences don't leak through timing; check every password (no early exit).
  let ok = false;
  for (const real of accepted) ok = safeEqual(sign(`pw:${input}`), sign(`pw:${real}`)) || ok;
  return ok;
}

export function makeSessionValue(): string {
  const exp = String(Date.now() + TTL_MS);
  return `${exp}.${sign(exp)}`;
}

export async function isAuthed(): Promise<boolean> {
  if (!adminEnabled()) return false;
  const v = (await cookies()).get(COOKIE)?.value;
  if (!v) return false;
  const [exp, sig] = v.split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return safeEqual(sig, sign(exp));
}

export const cookieOptions = {
  httpOnly: true,
  sameSite: 'strict' as const,
  secure: process.env.NODE_ENV === 'production',
  path: '/',
  maxAge: TTL_MS / 1000,
};
