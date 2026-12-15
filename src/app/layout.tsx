import type { Metadata, Viewport } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import Preloader from '@/components/Preloader';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'J Arts — Handcrafted Tanjore Paintings', template: '%s | J Arts' },
  description: SITE.description,
  applicationName: 'J Arts',
  keywords: ['Tanjore painting', 'Thanjavur painting', 'gold foil painting', 'devotional art', 'J Arts', 'Indian art'],
  openGraph: {
    type: 'website',
    siteName: 'J Arts',
    locale: 'en_IN',
    url: SITE.url,
    title: 'J Arts — Handcrafted Tanjore Paintings',
    description: SITE.description,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'J Arts — Tanjore paintings' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'J Arts — Handcrafted Tanjore Paintings',
    description: SITE.description,
    images: ['/og-image.jpg'],
  },
  alternates: { canonical: '/' },
  icons: { icon: '/icon.svg' },
};

export const viewport: Viewport = {
  themeColor: '#080808',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <noscript>
          <style>{'.reveal,.rise{opacity:1!important;transform:none!important;animation:none!important}'}</style>
        </noscript>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Preloader />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
