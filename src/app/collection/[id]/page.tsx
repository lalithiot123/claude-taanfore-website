import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PaintingImage from '@/components/PaintingImage';
import PaintingCard from '@/components/PaintingCard';
import Reveal from '@/components/Reveal';
import { WhatsAppIcon } from '@/components/Icons';
import { getPainting, getPaintings } from '@/lib/paintings';
import { formatPrice } from '@/lib/format';
import { paintingEnquiryLink } from '@/lib/whatsapp';
import { SITE } from '@/lib/site';

export const revalidate = 60;

type Params = { id: string };

export async function generateStaticParams() {
  const all = await getPaintings();
  return all.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { id } = await params;
  const p = await getPainting(decodeURIComponent(id));
  if (!p) return { title: 'Painting not found' };
  const desc = p.description.length > 155 ? `${p.description.slice(0, 152)}…` : p.description;
  const img = p.image_url.startsWith('/') ? `${SITE.url}${p.image_url}` : p.image_url;
  return {
    title: p.title,
    description: desc,
    alternates: { canonical: `/collection/${encodeURIComponent(p.id)}` },
    openGraph: { title: `${p.title} | J Arts`, description: desc, images: [{ url: img, alt: p.title }], type: 'website' },
    twitter: { card: 'summary_large_image', title: `${p.title} | J Arts`, description: desc, images: [img] },
  };
}

export default async function PaintingPage({ params }: { params: Promise<Params> }) {
  const { id } = await params;
  const painting = await getPainting(decodeURIComponent(id));
  if (!painting) notFound();

  const all = await getPaintings();
  const related = [
    ...all.filter((p) => p.id !== painting.id && p.category === painting.category),
    ...all.filter((p) => p.id !== painting.id && p.category !== painting.category),
  ].slice(0, 3);
  const price = formatPrice(painting.price);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'VisualArtwork',
    name: painting.title,
    description: painting.description,
    image: painting.image_url.startsWith('/') ? `${SITE.url}${painting.image_url}` : painting.image_url,
    artform: 'Tanjore painting',
    creator: { '@type': 'Organization', name: SITE.name },
    ...(painting.price ? { offers: { '@type': 'Offer', price: painting.price, priceCurrency: 'INR' } } : {}),
  };

  return (
    <article className="detail">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">✦</span>
          <Link href="/collection">Collection</Link>
          <span aria-hidden="true">✦</span>
          <span aria-current="page">{painting.title}</span>
        </nav>

        <div className="detail__grid">
          <Reveal y={20}>
            <div className="detail__media">
              <div className="detail__media-inner">
                <PaintingImage
                  src={painting.image_url}
                  alt={`${painting.title} — Tanjore painting`}
                  sizes="(max-width: 900px) 92vw, 600px"
                  priority
                />
              </div>
            </div>
          </Reveal>

          <Reveal y={20} delay={0.1}>
            <div className="detail__info">
              <span className="eyebrow">{painting.category}</span>
              <h1>{painting.title}</h1>
              {price && (
                <p className="detail__price gold-text">
                  <small>Price</small>
                  {price}
                </p>
              )}
              <p className="detail__desc">{painting.description}</p>

              <ul className="detail__facts">
                <li>
                  <span>Art form</span>
                  <span>Tanjore painting</span>
                </li>
                <li>
                  <span>Category</span>
                  <span>{painting.category}</span>
                </li>
                <li>
                  <span>Sizes &amp; framing</span>
                  <span>Ask us on WhatsApp</span>
                </li>
              </ul>

              <div className="detail__cta">
                <a href={paintingEnquiryLink(painting.title)} target="_blank" rel="noopener noreferrer" className="btn btn--gold btn--block">
                  <WhatsAppIcon /> Enquire on WhatsApp
                </a>
                <Link href="/collection" className="btn btn--ghost btn--block">
                  Back to Collection
                </Link>
                {!price && <p className="detail__note">Pricing shared on enquiry.</p>}
              </div>
            </div>
          </Reveal>
        </div>

        {related.length > 0 && (
          <section style={{ marginTop: 'clamp(72px, 10vw, 130px)' }} aria-labelledby="related-title">
            <Reveal className="section-head">
              <span className="eyebrow">You may also like</span>
              <h2 id="related-title">More from the collection</h2>
            </Reveal>
            <div className="grid">
              {related.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.08}>
                  <PaintingCard painting={p} />
                </Reveal>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
