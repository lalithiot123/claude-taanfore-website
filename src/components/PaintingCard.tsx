import Link from 'next/link';
import PaintingImage from './PaintingImage';
import { WhatsAppIcon } from './Icons';
import { formatPrice } from '@/lib/format';
import { paintingEnquiryLink } from '@/lib/whatsapp';
import type { Painting } from '@/lib/types';

export default function PaintingCard({ painting, priority = false }: { painting: Painting; priority?: boolean }) {
  const price = formatPrice(painting.price);
  const href = `/collection/${encodeURIComponent(painting.id)}`;
  return (
    <article className="card">
      <Link href={href} className="card__media" aria-label={`View ${painting.title}`}>
        <PaintingImage
          src={painting.image_url}
          alt={`${painting.title} — Tanjore painting`}
          sizes="(max-width: 640px) 92vw, (max-width: 1100px) 45vw, 300px"
          priority={priority}
        />
        <span className="card__tag">{painting.category}</span>
      </Link>
      <div className="card__body">
        <h3 className="card__title">
          <Link href={href}>{painting.title}</Link>
        </h3>
        <p className="card__desc">{painting.description}</p>
        {price && <p className="card__price">{price}</p>}
        <div className="card__actions">
          <Link href={href} className="btn btn--ghost btn--sm">
            View
          </Link>
          <a
            href={paintingEnquiryLink(painting.title)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--wa btn--sm"
            aria-label={`Enquire about ${painting.title} on WhatsApp`}
          >
            <WhatsAppIcon /> Enquire
          </a>
        </div>
      </div>
    </article>
  );
}
