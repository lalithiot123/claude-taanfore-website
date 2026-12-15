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

/** Both passwords are required when ADMIN_PASSWORD_2 is set (otherwise just ADMIN_PASSWORD). Values come from server env vars only. */
export function checkPasswords(first: string, second: string): boolean {
  if (!adminEnabled()) return false;
  const p1 = process.env.ADMIN_PASSWORD || '';
  const p2 = process.env.ADMIN_PASSWORD_2 || '';
  const needSecond = p2.length > 0;
  // Compare HMACs so length differences don't leak through timing; evaluate both with no early exit.
  const ok1 = safeEqual(sign(`pw1:${first}`), sign(`pw1:${p1}`));
  const ok2 = needSecond ? safeEqual(sign(`pw2:${second}`), sign(`pw2:${p2}`)) : true;
  return ok1 && ok2;
}

export function secondPasswordRequired(): boolean {
  return (process.env.ADMIN_PASSWORD_2 || '').length > 0;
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
