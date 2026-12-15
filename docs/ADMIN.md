# Managing paintings with /admin

`https://your-domain/admin` is a private, password-protected page (hidden from search engines).

## What you can do
- Edit a painting's **title, description, category and price** (empty price = "Pricing shared on enquiry")
- **Add** a painting (upload a photo; it is converted to a fast WebP automatically)
- **Replace** a painting's image, **reorder** (Up/Down) and **remove** paintings
- Press **Save changes** — nothing goes live until you do

## How saving works
Save makes **one commit to your GitHub repository** (`data/paintings.json` plus any new images). Hostinger sees the push and rebuilds, so the change is live in about **1–3 minutes**. Every change is therefore in GitHub history and can be undone by reverting the commit.

## One-time setup

### 1. Create a GitHub token (only this repo)
1. GitHub → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**
2. **Repository access:** *Only select repositories* → `claude-taanfore-website`
3. **Permissions → Repository permissions → Contents: Read and write**
4. Set a long expiry (or no expiry), generate, and copy the token (starts with `github_pat_`). When it expires, create a new one and update Hostinger.

### 2. Add environment variables in Hostinger
(**Web app → Environment variables**, then redeploy)

| Name | Value |
|---|---|
| `ADMIN_PASSWORD` | a long password you choose (8+ characters) |
| `ADMIN_PASSWORD_2` | second password; when set, the login asks for BOTH passwords |
| `ADMIN_SESSION_SECRET` | any long random text |
| `GITHUB_TOKEN` | the token from step 1 |
| `GITHUB_REPO` | `lalithiot123/claude-taanfore-website` |
| `GITHUB_BRANCH` | `main` |

Never put these in the code or in GitHub. Without `ADMIN_PASSWORD`, `/admin` stays disabled.

## Good to know
- Saving while a previous deploy is still building is fine; Hostinger queues builds.
- Use clear photos; images are placed on a dark 4:5 canvas without cropping.
- Two people saving at the same moment: the last save wins, so reload `/admin` before editing.
- Local testing: with no `GITHUB_TOKEN`, saves write to files on your computer (`npm run dev`, set `ADMIN_PASSWORD` in `.env.local`).
