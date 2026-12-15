# Deploying J Arts on Hostinger

## 1. Which Hostinger plan do I need?

This site is a **Next.js server application**, so it needs Hostinger's **Node.js Web Apps** feature. According to Hostinger's current documentation that is available on:

- **Business Web Hosting**
- **Cloud Startup / Cloud Professional / Cloud Enterprise / Cloud Enterprise Plus**

Basic shared hosting plans (and PHP/WordPress-only setups) should **not** be assumed to run it — confirm "Node.js web apps" is listed for the plan before you buy. VPS also works but needs manual command-line setup.

Why not static export? Collection data is read from Supabase and pages refresh automatically (ISR) and image optimisation runs on the server, so the app uses Next.js `output: 'standalone'`, which Hostinger runs natively. Supabase works unchanged because it is called over HTTPS using the public anon key.

Sources: Hostinger docs — https://docs.hostinger.com/node.js/creating-an-app and https://docs.hostinger.com/node.js/overview

## 2. Settings at a glance

| Setting | Value |
|---|---|
| Framework preset | Next.js (auto-detected) |
| Node.js version | **22.x** (18, 20, 22, 24 are supported) |
| Install command | `npm install` (auto) |
| Build command | `npm run build` |
| Start | handled by Hostinger (standalone server); locally `npm start` |
| Branch | `main` |

## 3. Step by step

1. Push this project to GitHub (private repo is fine).
2. Complete the Supabase setup in `README.md` and copy the URL and anon key.
3. In **hPanel → Websites → Add Website → Node.js web app**, connect GitHub, authorise access to the repository and select it and the `main` branch.
4. Choose **Node.js 22**, keep the auto-detected Next.js preset and build command.
5. Open **Environment variables** and add (see `.env.example`):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL` (e.g. `https://www.yourdomain.com`)
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` = `919980874444`
   - optional: `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_CONTACT_ADDRESS`

   Hostinger makes these available at build and runtime and keeps them between deploys. Add them **before** the first build (or redeploy afterwards), since `NEXT_PUBLIC_*` values are compiled in.
6. Start the deployment and wait for the build to finish; open the temporary preview URL and test.

## 4. Connecting your custom domain

1. In the web app's dashboard in hPanel, look for the **Domain / Connect domain** option and choose your domain (bought at Hostinger or elsewhere).
2. If the domain is at another registrar, either point its nameservers to Hostinger's, or add the **A / CNAME records** Hostinger shows you at your registrar.
3. Wait for DNS to propagate (minutes to a few hours) and for the free SSL certificate to be issued.
4. Set `NEXT_PUBLIC_SITE_URL` to the final `https://` address and redeploy so the sitemap and Open Graph links are correct.
5. Submit `https://yourdomain.com/sitemap.xml` in Google Search Console.

(Exact menu labels can change; Hostinger's guide for connecting a domain to a Node.js web app has the current screens.)

## 5. Updating the site later

- **Paintings, titles, prices, descriptions:** edit in Supabase — live within about a minute, no deploy.
- **Code or design changes:** commit and push to `main`. Hostinger's GitHub integration pulls the commit, installs, builds and restarts automatically (auto-deployment is on by default and can be paused or redeployed manually in the dashboard). A failed build keeps the previous version running and you can roll back from the Deployments list.

## 6. Troubleshooting

- *"Failed to build"* — open the build log; run `npm run build` locally first to reproduce.
- *Images from Supabase don't show* — confirm `NEXT_PUBLIC_SUPABASE_URL` was set **before** the build, the bucket is public and the row's `image_url` is the public URL.
- *Starter paintings still showing* — the `paintings` table is empty or the env variables are missing.
- *Site slow after idle* — Hostinger can pause apps without traffic and restarts them on the next request.
