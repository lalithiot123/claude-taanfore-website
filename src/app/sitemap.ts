import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { getPaintings } from '@/lib/paintings';


export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paintings = await getPaintings();
  const pages = ['', '/collection', '/about', '/contact'].map((p) => ({
    url: `${SITE.url}${p}`,
    changeFrequency: 'weekly' as const,
    priority: p === '' ? 1 : 0.8,
  }));
  return [
    ...pages,
    ...paintings.map((p) => ({
      url: `${SITE.url}/collection/${encodeURIComponent(p.id)}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
