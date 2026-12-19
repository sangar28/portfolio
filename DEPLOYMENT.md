# Deployment Guide — SANGARA.

This portfolio builds to static assets (`dist/`) using Vite and is configured for zero-cost deployment on Vercel's Hobby tier (`*.vercel.app`) via [vercel.json](./vercel.json). No backend server, database, or paid service is required.

---

## 1. Vercel Project Configuration

- **Framework Preset:** `Vite`
- **Root Directory:** `./` (project root containing `package.json`)
- **Install Command:** `npm install`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Node.js Version:** `20.x` or `24.x` (verified locally on `v24.16.0`)

These settings are declared explicitly in [vercel.json](./vercel.json).

---

## 2. SPA Rewrite & Headers Explanation

Because React Router handles `/projects`, `/projects/:slug`, and `*` client-side, refreshing or opening nested URLs directly on a static host would return HTTP 404 unless rewritten to `/index.html`.

[vercel.json](./vercel.json) configures:
- **SPA Rewrite:**
  ```json
  "source": "/((?!assets/|documents/|favicon\\.svg|robots\\.txt|sitemap\\.xml).*)" -> "/index.html"
  ```
  - Rewrites page routes (`/`, `/projects`, `/projects/ipl-2026`, `/projects/quickbite`, `/projects/flixx`, `/projects/echopolish`, and unknown routes) to `/index.html` with HTTP 200 so React Router renders the matching page or `NotFoundPage`.
  - Excludes `/assets/*`, `/documents/*`, `/favicon.svg`, `/robots.txt`, and `/sitemap.xml` so static files and missing asset requests never silently return HTML.
- **Headers:**
  - `/assets/*`: `Cache-Control: public, max-age=31536000, immutable` for hashed build chunks.
  - `/*`: `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin`.

---

## 3. Vercel Deployment Steps

### Option A: Deploy via Vercel Dashboard (GitHub)

1. **Initialize Git & Push to GitHub** (run from `e:\collegeProject\sangara-portfolio`):
   ```powershell
   git init
   git add .
   git commit -m "feat: SANGARA portfolio production foundation"
   git branch -M main
   git remote add origin https://github.com/sangar28/<repo-name>.git
   git push -u origin main
   ```
   Verify `.gitignore` excludes `node_modules/`, `dist/`, `.env`, and `.vercel`.
2. **Import into Vercel:**
   - Sign in to https://vercel.com and click **Add New... -> Project**.
   - Select your GitHub repository.
   - Confirm **Framework Preset** = `Vite`, **Root Directory** = `./`, **Build Command** = `npm run build`, **Output Directory** = `dist` (auto-detected from `vercel.json`).
   - Click **Deploy** (Hobby / Free plan — no domain purchase or paid add-ons required).

### Option B: Deploy via Vercel CLI (No GitHub Required)

```powershell
# Authenticate once in browser
npx.cmd vercel login

# Preview deploy
npx.cmd vercel

# Production deploy to free *.vercel.app URL
npx.cmd vercel --prod
```

---

## 4. Production URL Configuration (After First Deploy)

Once Vercel assigns your `https://<project>.vercel.app` URL:

1. **Set Environment Variable in Vercel:**
   - Go to **Project Settings -> Environment Variables**.
   - Add `VITE_SITE_URL` = `https://<project>.vercel.app` (no trailing slash) for **Production**.
2. **Replace `https://example.com` in Static Files:**
   - [index.html](./index.html) (`link[rel="canonical"]`, `og:url`, and JSON-LD `Person` / `WebSite` `url`)
   - [public/sitemap.xml](./public/sitemap.xml)
   - [public/robots.txt](./public/robots.txt)
3. **Rebuild & Redeploy:**
   - Push the updated commit (Dashboard flow) or run `npx.cmd vercel --prod` (CLI flow) so static HTML, canonical tags, JSON-LD, `sitemap.xml`, and `robots.txt` all reflect the live `vercel.app` origin.

*(Client-side `src/utils/seo.js` also automatically uses `window.location.origin` on `https://` when `VITE_SITE_URL` is unset or still set to the `https://example.com` placeholder.)*

---

## 5. Updating Resume, Certificates & Data After Launch

### Replace / Upload Resume PDF
1. Copy your PDF to `public/documents/resume.pdf`.
2. Open [src/data/profile.js](./src/data/profile.js) and set `resume.available` to `true`.

### Replace / Upload Certificate Files
1. Copy the six original certificate files into `public/assets/certificates/` using the exact filenames documented in [ASSET_GUIDE.md](./ASSET_GUIDE.md).
2. Open [src/data/certificates.js](./src/data/certificates.js) and set `assetAvailable: true` on each uploaded entry.

### Add Profile Photo, Project Screenshots, or Education Data
- **Profile Photo:** Copy image to `public/assets/profile/avatar.jpg` and set `avatar.available: true` in [src/data/profile.js](./src/data/profile.js).
- **Project Screenshots:** Copy images to `public/assets/projects/<slug>/` and populate `screenshots: [{ src, alt, caption }]` in [src/data/projects.js](./src/data/projects.js).
- **Education:** Populate verified degree/institution records in [src/data/education.js](./src/data/education.js).

### Redeploy After Any Update
```powershell
# Verify locally
npm.cmd test
npm.cmd run build
npm.cmd run test:e2e

# Push to GitHub (auto-deploys on Vercel) OR run Vercel CLI:
npx.cmd vercel --prod
```
