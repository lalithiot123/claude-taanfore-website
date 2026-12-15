import { NextResponse } from 'next/server';
import sharp from 'sharp';
import { isAuthed } from '@/lib/adminAuth';
import { slugify } from '@/lib/slug';

export const runtime = 'nodejs';

/** Converts an uploaded photo to a web-ready WebP (up to 2000 px, nothing cropped, high quality). Not saved until "Save changes". */
export async function POST(req: Request) {
  if (!(await isAuthed())) return NextResponse.json({ error: 'Please log in again.' }, { status: 401 });
  const form = await req.formData().catch(() => null);
  const file = form?.get('file');
  if (!(file instanceof File)) return NextResponse.json({ error: 'No file received.' }, { status: 400 });
  if (file.size > 15 * 1024 * 1024) return NextResponse.json({ error: 'Image is larger than 15 MB.' }, { status: 413 });
  try {
    // High quality: up to 2000x2500, never enlarged, nothing cropped; padded to the site's 4:5 frame.
    const scaled = await sharp(Buffer.from(await file.arrayBuffer()))
      .rotate()
      .resize(2000, 2500, { fit: 'inside', withoutEnlargement: true })
      .toBuffer({ resolveWithObject: true });
    const { width: w, height: h } = scaled.info;
    const W = Math.max(w, Math.ceil(h * 0.8));
    const H = Math.max(h, Math.ceil(W / 0.8));
    const out = await sharp(scaled.data)
      .extend({
        top: Math.floor((H - h) / 2),
        bottom: Math.ceil((H - h) / 2),
        left: Math.floor((W - w) / 2),
        right: Math.ceil((W - w) / 2),
        background: '#0a0a0b',
      })
      .webp({ quality: 92, effort: 5 })
      .toBuffer();
    const base = slugify(file.name.replace(/\.[^.]+$/, '')).slice(0, 40);
    const path = `/paintings/${base}-${Date.now().toString(36)}.webp`;
    return NextResponse.json({ path, data: out.toString('base64') });
  } catch {
    return NextResponse.json({ error: 'That file is not a readable image (use JPG, PNG or WebP).' }, { status: 400 });
  }
}
