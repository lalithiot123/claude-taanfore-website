import { getSupabase } from './supabase';
import { SAMPLE_PAINTINGS } from './sampleData';
import type { Painting } from './types';

const COLUMNS = 'id,title,description,image_url,price,category';

function normalise(row: Record<string, unknown>): Painting {
  return {
    id: String(row.id),
    title: String(row.title ?? 'Untitled'),
    description: String(row.description ?? ''),
    image_url: String(row.image_url ?? ''),
    price: row.price === null || row.price === undefined ? null : Number(row.price),
    category: String(row.category ?? 'Tanjore'),
  };
}

/** All paintings — from Supabase when configured, otherwise demo data. */
export async function getPaintings(): Promise<Painting[]> {
  const supabase = getSupabase();
  if (!supabase) return SAMPLE_PAINTINGS;
  try {
    const { data, error } = await supabase
      .from('paintings')
      .select(COLUMNS)
      .order('created_at', { ascending: false });
    if (error) throw error;
    if (!data || data.length === 0) return SAMPLE_PAINTINGS;
    return data.map(normalise);
  } catch (err) {
    console.error('[paintings] Supabase fetch failed, using demo data:', err);
    return SAMPLE_PAINTINGS;
  }
}

export async function getPainting(id: string): Promise<Painting | null> {
  const all = await getPaintings();
  return all.find((p) => p.id === id) ?? null;
}
