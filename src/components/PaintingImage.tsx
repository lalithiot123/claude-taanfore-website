import Image from 'next/image';

interface Props {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
}

function canOptimise(src: string): boolean {
  if (src.startsWith('/')) return true;
  const supa = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!supa) return false;
  try {
    return new URL(src).hostname === new URL(supa).hostname;
  } catch {
    return false;
  }
}

/**
 * Fills its (positioned) parent. Local and Supabase Storage images go through the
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
