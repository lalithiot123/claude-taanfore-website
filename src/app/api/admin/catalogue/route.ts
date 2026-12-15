import { NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { CATALOGUE_TAG } from '@/lib/paintings';
import { isAuthed } from '@/lib/adminAuth';
import { readCatalogue, saveCatalogue } from '@/lib/catalogueStore';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  if (!(await isAuthed())) return NextResponse.json({ error: 'Not logged in.' }, { status: 401 });
  try {
    return NextResponse.json({ paintings: await readCatalogue() });
  } catch (e) {
    console.error('[admin] read failed', e);
    return NextResponse.json({ error: 'Could not load the catalogue.' }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  if (!(await isAuthed())) return NextResponse.json({ error: 'Please log in again.' }, { status: 401 });
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  try {
    const images: Record<string, Buffer> = {};
    for (const [p, b64] of Object.entries((body.images ?? {}) as Record<string, string>)) {
      images[p] = Buffer.from(String(b64), 'base64');
    }
    const { paintings, mode } = await saveCatalogue(body.paintings, images);
    // Refresh the public pages right away (text edits show in seconds; new photos appear after the rebuild).
    revalidateTag(CATALOGUE_TAG);
    revalidatePath('/', 'layout');
    return NextResponse.json({ ok: true, paintings, mode });
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Save failed.';
    console.error('[admin] save failed', e);
    // Show validation messages; hide internal/GitHub details.
    const safe = msg.startsWith('GitHub') ? 'Could not save to GitHub. Check the GITHUB_TOKEN and repository settings.' : msg;
    return NextResponse.json({ error: safe }, { status: 400 });
  }
}
