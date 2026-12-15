# J Arts — Tanjore Painting Gallery

A premium black-and-gold gallery website for **J Arts**, built with **Next.js 15 (App Router)** and **Motion** (animations). Designed to be deployed on **Hostinger Node.js hosting** straight from GitHub.

- Pages: Home, Collection, painting detail, About Us, Contact
- Every painting has a **WhatsApp enquiry** button with a pre-filled message (number `9980874444`)
- Paintings live in `data/paintings.json` (images in `public/paintings/`) and are managed from a password-protected **/admin** page
- SEO: per-page titles/descriptions, Open Graph, JSON-LD, `sitemap.xml`, `robots.txt`
- Performance: WebP/AVIF via Next image optimiser, lazy loading, static pages

## Quick start

```bash
nvm use            # Node 22 (see .nvmrc); Node 20+ works
npm install
cp .env.example .env.local   # optional — site works without it (starter catalogue)
npm run dev        # http://localhost:3000
```

Production build, exactly as Hostinger runs it:

```bash
npm run build      # also copies public/ and .next/static into the standalone bundle
npm start          # node .next/standalone/server.js  (PORT env var supported)
```

## Project structure

```
src/app/            routes (layout, home, collection, collection/[id], about, contact, sitemap, robots)
src/components/     Navbar, Hero, PaintingCard, CollectionGrid, Reveal, Footer, WhatsAppFloat …
src/lib/            paintings.ts (reads data/paintings.json), catalogueStore.ts (admin saves), adminAuth.ts, whatsapp.ts, site.ts
data/paintings.json the catalogue (title, description, image_url, price, category)
public/paintings/   painting images (WebP)
src/app/admin       /admin editor + src/app/api/admin (login, image, catalogue)
scripts/            prepare-images.mjs (photo -> WebP helper), postbuild.mjs
docs/DEPLOYMENT.md  Hostinger deployment guide
docs/ADMIN.md       how to use and set up /admin
```

## Environment variables

See `.env.example`. Public settings (`NEXT_PUBLIC_*`) are baked in at build time. The admin secrets (`ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `GITHUB_TOKEN`) are server-side only — never prefix them with `NEXT_PUBLIC_` and never commit them.

## Managing paintings

Open `/admin`, log in, edit titles / descriptions / prices / categories, add or remove paintings (with image upload), reorder, and press **Save changes**. The change is committed to GitHub and Hostinger redeploys automatically. Setup and usage: `docs/ADMIN.md`.

## Updating the website

Push to the branch connected on Hostinger; it rebuilds and redeploys automatically. See `docs/DEPLOYMENT.md`.

## Notes

- You can also edit `data/paintings.json` by hand and push to GitHub.
- Contact details (email, Instagram, address) show "coming soon" placeholders until you set the matching env variables.
