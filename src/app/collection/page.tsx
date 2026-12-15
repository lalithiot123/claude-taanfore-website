import type { Metadata } from 'next';
import Reveal from '@/components/Reveal';
import CollectionGrid from '@/components/CollectionGrid';
import { getPaintings } from '@/lib/paintings';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Collection',
  description:
    'Browse the J Arts collection of handcrafted Tanjore paintings — Venkateswara, Lakshmi, Saraswati, Krishna and more. Enquire on WhatsApp.',
  alternates: { canonical: '/collection' },
};

export default async function CollectionPage() {
  const paintings = await getPaintings();
  return (
    <>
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
    </>
  );
}
