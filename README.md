# J Arts — Tanjore Painting Gallery

A premium black-and-gold gallery website for **J Arts**, built with **Next.js 15 (App Router)**, **Supabase** (database + image storage) and **Motion** (animations). Designed to be deployed on **Hostinger Node.js hosting** straight from GitHub.

- Pages: Home, Collection, painting detail, About Us, Contact
- Every painting has a **WhatsApp enquiry** button with a pre-filled message (number `9980874444`)
- Paintings load **dynamically from Supabase**; without Supabase the bundled starter catalogue is shown
- SEO: per-page titles/descriptions, Open Graph, JSON-LD, `sitemap.xml`, `robots.txt`
- Performance: WebP/AVIF via Next image optimiser, lazy loading, ISR (pages refresh every 60 s)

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
src/lib/            supabase.ts (client), paintings.ts (data access + fallback), whatsapp.ts, site.ts, sampleData.ts
public/paintings/   starter painting images (WebP)
supabase/schema.sql database table, RLS policy, storage bucket
scripts/            prepare-images.mjs (photo -> WebP helper), postbuild.mjs
docs/DEPLOYMENT.md  Hostinger deployment guide
```

## Environment variables

See `.env.example`. **Only public values are used** — the Supabase *anon* key (read-only through Row Level Security). **Never** add the `service_role` key anywhere in this project.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/publishable key |
| `NEXT_PUBLIC_SITE_URL` | Your live domain (sitemap, canonical, Open Graph) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Digits only with country code, default `919980874444` |
| `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_CONTACT_ADDRESS` | Optional; show on Contact page/footer when set |

`NEXT_PUBLIC_*` values are baked in **at build time**, so change them → redeploy.

## Supabase setup (10 minutes)

1. Create a project at [supabase.com](https://supabase.com).
2. **SQL Editor** → paste `supabase/schema.sql` → Run. This creates the `paintings` table (`id, title, description, image_url, price, category`), a read-only public policy and a public `paintings` storage bucket.
3. **Storage → paintings** → upload your images (WebP/JPEG, about 1000×1250 px, under ~400 KB is ideal). Copy each file's public URL.
4. **Table Editor → paintings → Insert row**: fill title, description, `image_url` (the public URL), category, and optionally `price` (leave empty to hide the price; the page then says "Pricing shared on enquiry").
5. **Project Settings → API**: copy the *Project URL* and the *anon public* key into Hostinger's environment variables (and `.env.local` for local work).
6. Within about a minute the website shows your rows. The starter catalogue appears only while the table is empty.

To add, edit or remove a painting later you only touch Supabase — no code change or redeploy.

## Updating the website

Push to the branch connected on Hostinger; it rebuilds and redeploys automatically. See `docs/DEPLOYMENT.md`.

## Notes

- The bundled starter paintings are in `src/lib/sampleData.ts`; titles and descriptions there are written from the artworks and can be edited.
- Contact details (email, Instagram, address) show "coming soon" placeholders until you set the matching env variables.
