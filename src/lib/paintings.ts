import data from '../../data/paintings.json';
import type { Painting } from './types';

/**
 * The catalogue lives in data/paintings.json (edited through /admin, which commits
 * the change to GitHub so the host redeploys). Images live in public/paintings/.
 */
export async function getPaintings(): Promise<Painting[]> {
  return (data as Painting[]).map((p) => ({
    id: String(p.id),
    title: String(p.title ?? 'Untitled'),
    description: String(p.description ?? ''),
    image_url: String(p.image_url ?? ''),
    price: p.price === null || p.price === undefined || (p.price as unknown) === '' ? null : Number(p.price),
    category: String(p.category ?? 'Tanjore'),
  }));
}

export async function getPainting(id: string): Promise<Painting | null> {
  const all = await getPaintings();
  return all.find((p) => p.id === id) ?? null;
}
