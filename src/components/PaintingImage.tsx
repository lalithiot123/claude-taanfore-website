import Image from 'next/image';

interface Props {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
}

const STATIC = process.env.NEXT_PUBLIC_STATIC === '1';
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

function canOptimise(src: string): boolean {
  return src.startsWith('/') && !STATIC;
}

/**
 * Fills its (positioned) parent. Images go through the
 * Next.js optimiser (AVIF/WebP, responsive sizes). Any other host is rendered as-is.
 */
export default function PaintingImage({ src, alt, sizes, priority }: Props) {
  return (
    <Image
      src={STATIC && src.startsWith('/') ? `${BASE}${src}` : src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      quality={80}
      unoptimized={!canOptimise(src)}
      style={{ objectFit: 'cover' }}
    />
  );
}
