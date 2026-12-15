/**
 * One-off helper used to turn the original JPEG photos into web-ready WebP
 * (4:5 canvas on a dark ground, nothing cropped except room backgrounds).
 * Usage: node scripts/prepare-images.mjs <input-dir>
 * Not needed for day-to-day work: upload new images through Supabase Storage instead.
 */
import sharp from 'sharp';
import { join } from 'node:path';

const dir = process.argv[2] || '/mnt/user-data/uploads';
const out = join(import.meta.dirname, '..', 'public', 'paintings');

// [source file, output slug, optional crop {left, top, width, height}]
const jobs = [
  ['8178c31c-image.jpg', 'saraswati'],
  ['5e3f043a-image.jpg', 'satyanarayana-banana-grove'],
  ['1ade5797-image.jpg', 'lakshmi-gold-relief', { left: 5, top: 85, width: 865, height: 1070 }],
  ['45561a88-image.jpg', 'venkateswara-blue', { left: 0, top: 10, width: 960, height: 1215 }],
  ['eb3a3d27-image.jpg', 'lakshmi-pink-lotus', { left: 0, top: 205, width: 945, height: 1045 }],
  ['cbd3e6d4-image.jpg', 'satyanarayana-classic'],
  ['49aab6c7-image.jpg', 'tree-of-life-peacocks'],
  ['fd1348a1-image.jpg', 'radha-krishna'],
  ['36cb257c-image.jpg', 'annapoorani'],
  ['2707a2cd-image.jpg', 'venkateswara-black-gold'],
];

for (const [file, slug, crop] of jobs) {
  let img = sharp(join(dir, file));
  if (crop) img = img.extract(crop);
  await img
    .resize(1000, 1250, { fit: 'contain', background: '#0a0a0b' })
    .webp({ quality: 82 })
    .toFile(join(out, `${slug}.webp`));
  console.log('wrote', slug);
}
