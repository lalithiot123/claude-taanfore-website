'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import PaintingImage from './PaintingImage';
import { ArrowIcon, WhatsAppIcon } from './Icons';
import { generalEnquiryLink } from '@/lib/whatsapp';
import type { Painting } from '@/lib/types';

const SPARKS = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 37 + 7) % 100}%`,
  delay: `${(i * 1.3) % 9}s`,
  dur: `${9 + ((i * 5) % 8)}s`,
}));

export default function Hero({ paintings }: { paintings: Painting[] }) {
  const reduce = useReducedMotion();
  const [main, a, b] = [paintings[0], paintings[1] ?? paintings[0], paintings[2] ?? paintings[0]];
  const rise = (d: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 30 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1, delay: d, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="hero" aria-labelledby="hero-title">
      <svg className="hero__mandala" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth=".35" aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => (
          <ellipse key={i} cx="100" cy="100" rx="14" ry="92" transform={`rotate(${i * 15} 100 100)`} />
        ))}
        {[96, 78, 60, 42, 24].map((r) => (
          <circle key={r} cx="100" cy="100" r={r} />
        ))}
      </svg>
      <div className="sparks" aria-hidden="true">
        {SPARKS.map((s, i) => (
          <i key={i} style={{ left: s.left, animationDelay: s.delay, animationDuration: s.dur }} />
        ))}
      </div>

      <div className="wrap hero__grid">
        <div>
          <motion.span className="eyebrow" {...rise(0.1)}>
            Handcrafted Tanjore Paintings
          </motion.span>
          <motion.h1 id="hero-title" className="hero__title" {...rise(0.25)}>
            Where Art <br />
            Meets <em className="gold-text">Divinity</em>
          </motion.h1>
          <motion.p className="hero__lead" {...rise(0.4)}>
            Gold foil, vivid colour and centuries of devotion — each Tanjore painting is a luminous window into South
            India’s sacred artistic tradition, made to bring grace and glow to your home.
          </motion.p>
          <motion.div className="hero__cta" {...rise(0.55)}>
            <Link href="/collection" className="btn btn--gold">
              Explore Collection <ArrowIcon />
            </Link>
            <a href={generalEnquiryLink()} target="_blank" rel="noopener noreferrer" className="btn btn--wa">
              <WhatsAppIcon /> Enquire on WhatsApp
            </a>
          </motion.div>
          <motion.div className="hero__meta" {...rise(0.7)}>
            <div>
              <strong>Gold Foil</strong>
              <span>Traditional technique</span>
            </div>
            <div>
              <strong>Hand Painted</strong>
              <span>Every detail</span>
            </div>
            <div>
              <strong>Devotional</strong>
              <span>Sacred subjects</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero__art"
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__side hero__side--r" aria-hidden="true">
            <div className="hero__frame-inner">
              <PaintingImage src={b.image_url} alt="" sizes="(max-width: 900px) 30vw, 180px" />
            </div>
          </div>
          <div className="hero__side hero__side--l" aria-hidden="true">
            <div className="hero__frame-inner">
              <PaintingImage src={a.image_url} alt="" sizes="(max-width: 900px) 30vw, 180px" />
            </div>
          </div>
          <div className="hero__frame">
            <div className="hero__frame-inner">
              <PaintingImage
                src={main.image_url}
                alt={`${main.title} — Tanjore painting`}
                sizes="(max-width: 900px) 78vw, 470px"
                priority
              />
            </div>
          </div>
          <span className="hero__badge">{main.title}</span>
        </motion.div>
      </div>
      <div className="scroll-cue" aria-hidden="true">
        Scroll
      </div>
    </section>
  );
}
