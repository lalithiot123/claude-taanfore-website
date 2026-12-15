import { existsSync } from 'node:fs';
import path from 'node:path';
import localData from '../../data/paintings.json';
import type { Painting } from './types';

export const CATALOGUE_TAG = 'catalogue';

/**
 * The catalogue lives in data/paintings.json in GitHub. When GITHUB_REPO/GITHUB_TOKEN are set, the live site reads
 * the latest copy from GitHub (cached, and refreshed the moment /admin saves), so text edits appear within seconds
 * without waiting for a rebuild. Otherwise (or if GitHub is unreachable) the copy bundled in the build is used.
 */
async function loadRaw(): Promise<Painting[]> {
  const repo = process.env.GITHUB_REPO;
  const token = process.env.GITHUB_TOKEN;
  if (repo && token) {
    try {
      const res = await fetch(
        `${process.env.GITHUB_API_URL || 'https://api.github.com'}/repos/${repo}/contents/data/paintings.json?ref=${encodeURIComponent(process.env.GITHUB_BRANCH || 'main')}`,
        {
          headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github.raw+json', 'X-GitHub-Api-Version': '2022-11-28' },
          next: { revalidate: 300, tags: [CATALOGUE_TAG] },
        },
      );
      if (res.ok) {
        const json = await res.json();
        if (Array.isArray(json)) return json as Painting[];
      }
    } catch {
      /* fall back to the bundled copy */
    }
  }
  return localData as Painting[];
}

/** A new painting's image file only exists on the server after the next rebuild; hide it until then. */
function imageReady(url: string): boolean {
  if (!process.env.GITHUB_REPO) return true;
  try {
    return existsSync(path.join(process.cwd(), 'public', url.replace(/^\//, '')));
  } catch {
    return true;
  }
}

export async function getPaintings(): Promise<Painting[]> {
  return (await loadRaw())
    .map((p) => ({
      id: String(p.id),
      title: String(p.title ?? 'Untitled'),
      description: String(p.description ?? ''),
      image_url: String(p.image_url ?? ''),
      price: p.price === null || p.price === undefined || (p.price as unknown) === '' ? null : Number(p.price),
      category: String(p.category ?? 'Tanjore'),
    }))
    .filter((p) => imageReady(p.image_url));
}

export async function getPainting(id: string): Promise<Painting | null> {
  const all = await getPaintings();
  return all.find((p) => p.id === id) ?? null;
}
