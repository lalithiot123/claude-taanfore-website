import Link from 'next/link';
import Hero from '@/components/Hero';
import Reveal from '@/components/Reveal';
import PaintingCard from '@/components/PaintingCard';
import PaintingImage from '@/components/PaintingImage';
import CustomEnquiry from '@/components/CustomEnquiry';
import { ArrowIcon, BrushIcon, FoilIcon, LotusIcon, TempleIcon, WhatsAppIcon } from '@/components/Icons';
import { getPaintings } from '@/lib/paintings';
import { generalEnquiryLink } from '@/lib/whatsapp';
import { SITE } from '@/lib/site';

export const revalidate = 60;

const MARQUEE = ['Hand-painted devotion', 'Genuine gold-foil tradition', 'Raised relief artistry', 'Sacred South Indian heritage'];

export default async function HomePage() {
  const paintings = await getPaintings();
  const featured = paintings.slice(0, 6);
  const craftImage = paintings[0];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE.url}/#org`,
        name: SITE.name,
        url: SITE.url,
        logo: `${SITE.url}/icon.svg`,
        image: `${SITE.url}/og-image.jpg`,
        description: SITE.description,
        telephone: `+${SITE.whatsapp}`,
        contactPoint: { '@type': 'ContactPoint', telephone: `+${SITE.whatsapp}`, contactType: 'sales', availableLanguage: ['English'] },
        ...(SITE.instagram ? { sameAs: [SITE.instagram] } : {}),
      },
      { '@type': 'WebSite', '@id': `${SITE.url}/#site`, url: SITE.url, name: SITE.name, inLanguage: 'en-IN', publisher: { '@id': `${SITE.url}/#org` } },
      {
        '@type': 'ItemList',
        name: 'J Arts Tanjore paintings',
        itemListElement: paintings.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: `${SITE.url}/collection/${encodeURIComponent(p.id)}`,
          name: p.title,
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero paintings={paintings} />

      <div className="strip" aria-hidden="true">
        <div className="strip__track">
          {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>

      <section className="section" aria-labelledby="featured-title">
        <div className="wrap">
          <Reveal className="section-head section-head--center">
            <span className="eyebrow">The Collection</span>
            <h2 id="featured-title">
              Featured <span className="gold-text">Masterpieces</span>
            </h2>
            <p>Each painting is a devotional work in gold and colour. Tap any piece to see it in full detail.</p>
          </Reveal>
          <div className="grid">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 0.08}>
                <PaintingCard painting={p} priority={i < 2} />
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <div style={{ margin: '56px auto 0', display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
              <Link href="/collection" className="btn btn--gold">
                View Full Collection <ArrowIcon />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="craft-title">
        <div className="wrap split">
          <Reveal>
            <div className="frame frame--offset">
              <div className="zoom">
                <PaintingImage
                  src={craftImage.image_url}
                  alt={`${craftImage.title} — Tanjore painting`}
                  sizes="(max-width: 900px) 90vw, 560px"
                />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">The Craft</span>
            <h2 id="craft-title">
              Gold, colour and <span className="gold-text">devotion</span>
            </h2>
            <p>
              A Tanjore painting is built in layers: a carefully prepared base, sculpted relief for the crowns and jewellery,
              thin gold foil laid over it, and bold colour for the figures and background.
            </p>
            <p className="muted">
              The result glows differently as the light moves across the room — which is why these paintings have been
              treasured in homes and temples across South India for generations.
            </p>
            <Link href="/about" className="btn btn--ghost" style={{ marginTop: 18 }}>
              Our Story <ArrowIcon />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="why-title">
        <div className="wrap">
          <Reveal className="section-head section-head--center">
            <span className="eyebrow">The Tradition</span>
            <h2 id="why-title">
              What makes a Tanjore painting <span className="gold-text">special</span>
            </h2>
          </Reveal>
          <div className="pillars">
            {[
              { Icon: FoilIcon, t: 'Gold foil', d: 'Gold foil is applied over raised relief, so jewellery and arches catch and reflect the light.' },
              { Icon: BrushIcon, t: 'Rich colour', d: 'Deep blues, reds and greens give each deity a vivid, devotional presence.' },
              { Icon: TempleIcon, t: 'Sacred heritage', d: 'Rooted in Thanjavur, the style carries centuries of South Indian temple tradition.' },
              { Icon: LotusIcon, t: 'For your home', d: 'Ideal for puja rooms, living spaces and thoughtful gifts for auspicious occasions.' },
            ].map(({ Icon, t, d }, i) => (
              <Reveal key={t} delay={i * 0.08}>
                <div className="pillar" style={{ height: '100%' }}>
                  <Icon className="pillar__icon" />
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CustomEnquiry />

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="cta-title">
        <div className="wrap">
          <Reveal>
            <div className="cta-band">
              <span className="eyebrow">Enquire</span>
              <h2 id="cta-title">
                Found a painting that <span className="gold-text">speaks to you?</span>
              </h2>
              <p>Message us on WhatsApp for details, sizes, framing options and pricing. We reply personally.</p>
              <a href={generalEnquiryLink()} target="_blank" rel="noopener noreferrer" className="btn btn--gold">
                <WhatsAppIcon /> Chat on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
