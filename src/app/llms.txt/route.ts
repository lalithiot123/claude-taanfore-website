import { getPaintings } from '@/lib/paintings';
import { SITE } from '@/lib/site';
import { formatPrice } from '@/lib/format';

export const dynamic = 'force-static';

/** Plain-text summary for AI assistants and search tools (https://llmstxt.org). */
export async function GET() {
  const paintings = await getPaintings();
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    'J Arts sells handcrafted Tanjore (Thanjavur) paintings: devotional artworks of Hindu deities in gold foil, raised relief and vivid colour. Customers enquire about a painting, its sizes, framing and pricing on WhatsApp.',
    '',
    '## Pages',
    `- [Home](${SITE.url}/): overview of J Arts and featured paintings`,
    `- [Collection](${SITE.url}/collection): all paintings with descriptions`,
    `- [About Us](${SITE.url}/about): the heritage, craft and meaning of Tanjore painting`,
    `- [Contact](${SITE.url}/contact): WhatsApp, phone and contact details`,
    '',
    '## Paintings',
    ...paintings.map((p) => {
      const price = formatPrice(p.price);
      const short = p.description.length > 160 ? `${p.description.slice(0, 157)}...` : p.description;
      return `- [${p.title}](${SITE.url}/collection/${encodeURIComponent(p.id)}): ${p.category}${price ? `, ${price}` : ', price on enquiry'}. ${short}`;
    }),
    '',
    '## Contact',
    `- WhatsApp / phone: ${SITE.displayPhone} (https://wa.me/${SITE.whatsapp})`,
    ...(SITE.email ? [`- Email: ${SITE.email}`] : []),
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
