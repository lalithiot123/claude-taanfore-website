import 'server-only';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import type { Painting } from './types';
import { slugify } from './slug';

const DATA_PATH = 'data/paintings.json';
const IMG_RE = /^\/paintings\/[a-z0-9][a-z0-9._-]*\.webp$/;

const repo = () => process.env.GITHUB_REPO || '';
const branch = () => process.env.GITHUB_BRANCH || 'main';
const token = () => process.env.GITHUB_TOKEN || '';
export const githubConfigured = () => Boolean(token() && repo());

async function gh<T>(p: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${process.env.GITHUB_API_URL || 'https://api.github.com'}/repos/${repo()}${p}`, {
    ...init,
    cache: 'no-store',
    headers: {
      Authorization: `Bearer ${token()}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`GitHub ${res.status} on ${p}: ${body.slice(0, 200)}`);
  }
  return res.json() as Promise<T>;
}

/** Latest catalogue: from GitHub when configured (so the editor never shows a stale build), else local file. */
export async function readCatalogue(): Promise<Painting[]> {
  if (githubConfigured()) {
    const f = await gh<{ content: string }>(`/contents/${DATA_PATH}?ref=${encodeURIComponent(branch())}`);
    return JSON.parse(Buffer.from(f.content, 'base64').toString('utf8'));
  }
  return JSON.parse(await fs.readFile(path.join(process.cwd(), DATA_PATH), 'utf8'));
}

/** Validates and normalises what the editor sends. Throws a user-readable Error. */
export function cleanPaintings(input: unknown, availableImages: Set<string>): Painting[] {
  if (!Array.isArray(input)) throw new Error('Invalid data.');
  if (input.length > 200) throw new Error('Too many paintings (max 200).');
  const used = new Set<string>();
  return input.map((raw, i) => {
    const r = (raw ?? {}) as Record<string, unknown>;
    const title = String(r.title ?? '').trim().slice(0, 120);
    if (!title) throw new Error(`Painting ${i + 1} needs a title.`);
    const description = String(r.description ?? '').trim().slice(0, 4000);
    const category = String(r.category ?? '').trim().slice(0, 60) || 'Tanjore';
    const image_url = String(r.image_url ?? '');
    if (!IMG_RE.test(image_url)) throw new Error(`"${title}" needs an image.`);
    if (!availableImages.has(image_url)) throw new Error(`Image for "${title}" was not found. Please upload it again.`);
    let price: number | null = null;
    if (r.price !== null && r.price !== undefined && String(r.price).trim() !== '') {
      price = Number(r.price);
      if (!Number.isFinite(price) || price < 0 || price > 100000000) throw new Error(`"${title}" has an invalid price.`);
    }
    let id = String(r.id ?? '');
    if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) id = slugify(title);
    let unique = id;
    for (let n = 2; used.has(unique); n++) unique = `${id}-${n}`;
    used.add(unique);
    return { id: unique, title, description, image_url, price, category };
  });
}

/** Image files that exist in the repo / on disk right now. */
async function existingImages(): Promise<Set<string>> {
  if (githubConfigured()) {
    const list = await gh<{ name: string }[]>(`/contents/public/paintings?ref=${encodeURIComponent(branch())}`);
    return new Set(list.map((f) => `/paintings/${f.name}`));
  }
  const names = await fs.readdir(path.join(process.cwd(), 'public', 'paintings')).catch(() => []);
  return new Set(names.map((n) => `/paintings/${n}`));
}

export async function saveCatalogue(
  rawPaintings: unknown,
  newImages: Record<string, Buffer>,
): Promise<{ paintings: Painting[]; mode: 'github' | 'local' }> {
  for (const p of Object.keys(newImages)) if (!IMG_RE.test(p)) throw new Error('Invalid image name.');
  const available = await existingImages();
  Object.keys(newImages).forEach((p) => available.add(p));
  const paintings = cleanPaintings(rawPaintings, available);
  const json = JSON.stringify(paintings, null, 2) + '\n';

  if (githubConfigured()) {
    const ref = await gh<{ object: { sha: string } }>(`/git/ref/heads/${encodeURIComponent(branch())}`);
    const parent = ref.object.sha;
    const commit = await gh<{ tree: { sha: string } }>(`/git/commits/${parent}`);
    const entries: { path: string; mode: string; type: string; sha: string }[] = [];
    const blob = async (content: string, encoding: 'utf-8' | 'base64') =>
      (await gh<{ sha: string }>('/git/blobs', { method: 'POST', body: JSON.stringify({ content, encoding }) })).sha;
    for (const [p, buf] of Object.entries(newImages)) {
      entries.push({ path: `public${p}`, mode: '100644', type: 'blob', sha: await blob(buf.toString('base64'), 'base64') });
    }
    entries.push({ path: DATA_PATH, mode: '100644', type: 'blob', sha: await blob(json, 'utf-8') });
    const tree = await gh<{ sha: string }>('/git/trees', {
      method: 'POST',
      body: JSON.stringify({ base_tree: commit.tree.sha, tree: entries }),
    });
    const created = await gh<{ sha: string }>('/git/commits', {
      method: 'POST',
      body: JSON.stringify({ message: 'content: update paintings via admin', tree: tree.sha, parents: [parent] }),
    });
    await gh(`/git/refs/heads/${encodeURIComponent(branch())}`, { method: 'PATCH', body: JSON.stringify({ sha: created.sha }) });
    return { paintings, mode: 'github' };
  }

  // Local mode (development, or a host with a writable disk).
  for (const [p, buf] of Object.entries(newImages)) {
    await fs.writeFile(path.join(process.cwd(), 'public', p), buf);
  }
  await fs.writeFile(path.join(process.cwd(), DATA_PATH), json);
  return { paintings, mode: 'local' };
}
