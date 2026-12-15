import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import PaintingImage from '@/components/PaintingImage';
import { ArrowIcon, BrushIcon, FoilIcon, LotusIcon, TempleIcon, WhatsAppIcon } from '@/components/Icons';
import { getPaintings } from '@/lib/paintings';
import { generalEnquiryLink } from '@/lib/whatsapp';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Discover the heritage of Tanjore paintings — the craftsmanship, gold foil, vibrant colour and spiritual meaning — and J Arts’ dedication to traditional Indian art.',
  alternates: { canonical: '/about' },
};

export default async function AboutPage() {
  const paintings = await getPaintings();
  const a = paintings[1] ?? paintings[0];
  const b = paintings[0];

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">About Us</span>
            <h1>
              Art that carries <span className="gold-text">centuries</span>
            </h1>
            <p>The story of Tanjore painting, and why we are devoted to keeping this tradition alive.</p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow">Heritage</span>
            <h2>
              Born in <span className="gold-text">Thanjavur</span>
            </h2>
            <p>
              Tanjore (Thanjavur) painting is a classical South Indian art form that takes its name from the town of Thanjavur
              in Tamil Nadu. It flourished under the patronage of local rulers and became closely tied to temples and
              devotional life.
            </p>
            <p className="muted">
              Its subjects are overwhelmingly sacred — deities such as Vishnu, Lakshmi, Krishna, Saraswati and Shiva — shown
              frontally, seated or standing within an arch or mandapam, and treated with great stillness and dignity.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="frame frame--offset">
              <div className="zoom">
                <PaintingImage src={a.image_url} alt={`${a.title} — Tanjore painting`} sizes="(max-width: 900px) 90vw, 560px" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap split split--rev">
          <Reveal>
            <div className="frame frame--offset">
              <div className="zoom">
                <PaintingImage src={b.image_url} alt={`${b.title} — Tanjore painting`} sizes="(max-width: 900px) 90vw, 560px" />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Craftsmanship</span>
            <h2>
              Made in <span className="gold-text">layers</span>
            </h2>
            <p className="muted">A traditional Tanjore painting passes through several careful stages:</p>
            <ol className="steps">
              <li>
                <div>
                  <strong>Base &amp; sketch</strong>
                  <span>The composition is drawn on a prepared surface, with the deity and architecture carefully outlined.</span>
                </div>
              </li>
              <li>
                <div>
                  <strong>Raised relief</strong>
                  <span>A paste is built up by hand to sculpt crowns, jewellery, arches and pillars so they stand out in relief.</span>
                </div>
              </li>
              <li>
                <div>
                  <strong>Gold foil &amp; stones</strong>
                  <span>Thin gold foil is laid over the relief, and coloured stones are set into ornaments and borders.</span>
                </div>
              </li>
              <li>
                <div>
                  <strong>Colour</strong>
                  <span>Bold, saturated colour completes the figures and background, giving the painting its glow.</span>
                </div>
              </li>
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal className="section-head section-head--center">
            <span className="eyebrow">Meaning</span>
            <h2>
              Gold, colour &amp; <span className="gold-text">spirit</span>
            </h2>
            <p>Every element in a Tanjore painting is chosen with intention.</p>
          </Reveal>
          <div className="pillars">
            {[
              { Icon: FoilIcon, t: 'Gold foil', d: 'Gold suggests divinity and radiance. As light moves across the surface, the relief seems to shimmer.' },
              { Icon: BrushIcon, t: 'Vibrant colour', d: 'Deep blues, reds and greens create a vivid backdrop that draws the eye to the deity at the centre.' },
              { Icon: TempleIcon, t: 'Sacred setting', d: 'Arches, pillars and drapes echo temple sanctums, turning a wall into a place of worship.' },
              { Icon: LotusIcon, t: 'Devotion', d: 'Such paintings are kept in homes for blessing, peace and remembrance, and given at auspicious occasions.' },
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

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal>
            <div className="cta-band">
              <span className="eyebrow">Our Dedication</span>
              <h2>
                Preserving <span className="gold-text">traditional</span> Indian art
              </h2>
              <p>
                J Arts is dedicated to presenting and preserving the Tanjore tradition, so that its beauty and devotion can be
                welcomed into homes today.
              </p>
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
                <Link href="/collection" className="btn btn--gold">
                  Explore Collection <ArrowIcon />
                </Link>
                <a href={generalEnquiryLink()} target="_blank" rel="noopener noreferrer" className="btn btn--wa">
                  <WhatsAppIcon /> WhatsApp Us
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
