/** Central site configuration. Values come from env vars with safe fallbacks. */
export const SITE = {
  name: 'J Arts',
  tagline: 'Timeless Art. Eternal Beauty.',
  description:
    'J Arts presents handcrafted Tanjore paintings — gold-foil devotional artworks rooted in South Indian tradition. Explore the collection and enquire on WhatsApp.',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919980874444').replace(/\D/g, ''),
  displayPhone: '+91 99808 74444',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || '',
  address: process.env.NEXT_PUBLIC_CONTACT_ADDRESS || '',
};

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/collection', label: 'Collection' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
] as const;
