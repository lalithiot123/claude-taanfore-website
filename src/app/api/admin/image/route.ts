import { NextResponse } from 'next/server';
import sharp from 'sharp';
import { isAuthed } from '@/lib/adminAuth';
import { slugify } from '@/lib/slug';

export const runtime = 'nodejs';

/** Converts an uploaded photo to a web-ready WebP (4:5 canvas, nothing cropped). Not saved until "Save changes". */
export async function POST(req: Request) {
  if (!(await isAuthed())) return NextResponse.json({ error: 'Please log in again.' }, { status: 401 });
  const form = await req.formData().catch(() => null);
  const file = form?.get('file');
  if (!(file instanceof File)) return NextResponse.json({ error: 'No file received.' }, { status: 400 });
  if (file.size > 15 * 1024 * 1024) return NextResponse.json({ error: 'Image is larger than 15 MB.' }, { status: 413 });
  try {
    const out = await sharp(Buffer.from(await file.arrayBuffer()))
      .rotate()
      .resize(1000, 1250, { fit: 'contain', background: '#0a0a0b' })
      .webp({ quality: 82 })
      .toBuffer();
    const base = slugify(file.name.replace(/\.[^.]+$/, '')).slice(0, 40);
    const path = `/paintings/${base}-${Date.now().toString(36)}.webp`;
    return NextResponse.json({ path, data: out.toString('base64') });
  } catch {
    return NextResponse.json({ error: 'That file is not a readable image (use JPG, PNG or WebP).' }, { status: 400 });
  }
}
