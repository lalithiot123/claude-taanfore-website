import { fileURLToPath } from 'node:url';
import path from 'node:path';

const srcDir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'src');

// STATIC_EXPORT=1 builds a plain static copy (used for the GitHub Pages preview).
const isStatic = process.env.STATIC_EXPORT === '1';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Standalone output = what Hostinger's Node.js hosting runs.
  output: isStatic ? 'export' : 'standalone',
  ...(isStatic ? { basePath, trailingSlash: true } : {}),
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    unoptimized: isStatic,
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 480, 640, 828, 1080, 1440, 1920],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  webpack(config) {
    config.resolve.alias['@'] = srcDir;
    return config;
  },
  experimental: { optimizePackageImports: ['motion'] },
  async headers() {
    if (isStatic) return [];
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
      {
        source: '/demo/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
};
export default nextConfig;
