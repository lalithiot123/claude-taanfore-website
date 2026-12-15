import { NextResponse } from 'next/server';
import { COOKIE, checkPasswords, cookieOptions, makeSessionValue } from '@/lib/adminAuth';

export const runtime = 'nodejs';

let failures = 0;
let lockedUntil = 0;

export async function POST(req: Request) {
  if (Date.now() < lockedUntil) {
    return NextResponse.json({ error: 'Too many attempts. Please wait a minute.' }, { status: 429 });
  }
  const body = await req.json().catch(() => ({}));
  if (!checkPasswords(String(body?.password ?? ''), String(body?.password2 ?? ''))) {
    failures += 1;
    if (failures >= 5) {
      lockedUntil = Date.now() + 60_000;
      failures = 0;
    }
    await new Promise((r) => setTimeout(r, 600));
    return NextResponse.json({ error: 'Incorrect password(s).' }, { status: 401 });
  }
  failures = 0;
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, makeSessionValue(), cookieOptions);
  return res;
}
