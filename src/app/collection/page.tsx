import type { Metadata } from 'next';
import Reveal from '@/components/Reveal';
import CustomEnquiry from '@/components/CustomEnquiry';
import CollectionGrid from '@/components/CollectionGrid';
import { getPaintings } from '@/lib/paintings';
import { SITE } from '@/lib/site';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Collection',
  description:
    'Browse the J Arts collection of handcrafted Tanjore paintings — Venkateswara, Lakshmi, Saraswati, Krishna and more. Enquire on WhatsApp.',
  alternates: { canonical: '/collection' },
};

export default async function CollectionPage() {
  const paintings = await getPaintings();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'J Arts Collection — Tanjore paintings',
    url: `${SITE.url}/collection`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: paintings.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}/collection/${encodeURIComponent(p.id)}`, name: p.title })),
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="page-hero">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">The Gallery</span>
            <h1>
              Our <span className="gold-text">Collection</span>
            </h1>
            <p>Handcrafted Tanjore paintings of deities and sacred motifs. Select a painting to view it in detail and enquire.</p>
          </Reveal>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <CollectionGrid paintings={paintings} />
        </div>
      </section>
      <CustomEnquiry id="custom-collection" />
    </>
  );
}
