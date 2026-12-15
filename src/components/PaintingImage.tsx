import Image from 'next/image';

interface Props {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
}

function canOptimise(src: string): boolean {
  return src.startsWith('/');
}

/**
 * Fills its (positioned) parent. Images go through the
 * Next.js optimiser (AVIF/WebP, responsive sizes). Any other host is rendered as-is.
 */
export default function PaintingImage({ src, alt, sizes, priority }: Props) {
  return (
    <Image
      src={src}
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
