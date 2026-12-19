# Asset Guide — SANGARA.

Static images, screenshots, certificates, and downloadable documents are stored under `public/` and referenced by relative root paths in `src/data/*.js`.

Missing files are **not** fabricated or substituted with stock media. When a file is copied into place, update the corresponding availability flag or `screenshots` array in `src/data/*.js`.

---

## 1. Resume Document

| Item | Target Path | Data Flag |
| --- | --- | --- |
| Owner Resume PDF | `public/documents/resume.pdf` | `profile.resume.available = true` in `src/data/profile.js` |

Until `resume.pdf` is copied into `public/documents/`, `Download Resume` remains intentionally disabled in the navigation bar so visitors do not hit a broken download.

---

## 5. Education Data

| Item | Target File | Behavior |
| --- | --- | --- |
| Verified Academic Records | `src/data/education.js` | Currently `[]`; `EducationSection` stays hidden until verified degree, institution, department, and period records are added. |

---

## 6. Production Domain & Metadata

- Replace the `https://example.com` placeholder in `VITE_SITE_URL`, `index.html`, `public/sitemap.xml`, and `public/robots.txt` prior to deployment (see [DEPLOYMENT.md](./DEPLOYMENT.md)).

---

## 2. Profile Image

| Item | Expected Path | Data Flag |
| --- | --- | --- |
| Profile Photo / Avatar | `public/assets/profile/avatar.jpg` (or `.webp`) | `profile.avatar.available = true` and matching `path` in `src/data/profile.js` |

---

## 3. Project Screenshots

Place project screenshots inside each project's directory and list entries in the project's `screenshots` array in `src/data/projects.js` using `{ src, alt, caption }` objects (or string paths), e.g.:

```js
screenshots: [
  {
    src: '/assets/projects/ipl-2026/overview.png',
    alt: 'IPL 2026 evaluation dashboard',
    caption: 'Phase-wise evaluation and leaderboard view',
  },
]
```

Until `screenshots` is populated, `ProjectPreviewMedia` and `ProjectGallery` render CSS interface concepts labeled `Concept Only`.

| Project | Target Directory |
| --- | --- |
| IPL 2026 Management Platform | `public/assets/projects/ipl-2026/` |
| QuickBite Smart Canteen | `public/assets/projects/quickbite/` |
| Flixx Movie Discovery | `public/assets/projects/flixx/` |
| EchoPolish Speech AI | `public/assets/projects/echopolish/` |

---

## 4. Certificate Documents

Copy the six original certificate files into `public/assets/certificates/` using these exact filenames (matching `src/data/certificates.js`), then flip `assetAvailable: true` on each entry:

| Certificate | Expected File Path |
| --- | --- |
| Design Thinking – A Primer (NPTEL / IIT Madras) | `public/assets/certificates/nptel certificate(design thinking).pdf` |
| Solid Edge Professional Level Certification (Siemens) | `public/assets/certificates/sollid edge professional exam certificate.pdf` |
| Generative AI MasterMind (Outskill) | `public/assets/certificates/Ai mastermind certificate.pdf` |
| Mastering Data Structures & Algorithms Using C and C++ (Udemy) | `public/assets/certificates/dsa udemy.jpg` |
| Understanding Incubation and Entrepreneurship (NPTEL / IIT Bombay) | `public/assets/certificates/Understanding Incubation and Entrepreneurship.pdf` |
| Fundamentals of Deep Learning (NVIDIA DLI) | `public/assets/certificates/nvidia DLI.pdf` |
