# Implementation Plan — SANGARA.

## Milestone 1 — Project Foundation (Completed)

- [x] Initialize React 19 + Vite (JavaScript / JSX) with Tailwind CSS v4
- [x] Install React Router DOM, Framer Motion, Lucide React, Vitest, and React Testing Library
- [x] Establish modular folder structure and initial routes (`/`, `/projects`, `/projects/:slug`, `*`)
- [x] Implement flash-free `ThemeProvider`, `useTheme`, and `ThemeToggle`
- [x] Verify initial tests and production build

## Milestone 2 — Design System, Core Shell & Verified Content Integration (Completed)

- [x] Extend centralized semantic tokens and build reusable UI/common primitives
- [x] Upgrade `Navbar` and `Footer`, populate verified data files, and create `ASSET_GUIDE.md`

## Milestone 3 & 3.1 — Homepage: Hero, About, Skills, Featured Projects & Visual Refinements (Completed)

- [x] Implement `HeroSection` + `HeroVisual`, `AboutSection`, `SkillsSection`, and `FeaturedProjects`
- [x] Fix workspace square grid + radial glow layering and tighten Hero spacing

## Milestone 4 — Experience, Achievements, Certifications, Education & Contact (Completed)

- [x] Implement `ExperienceSection`, `AchievementsSection`, `CertificationsSection`, conditional `EducationSection`, and `ContactSection`

## Milestone 5 — Project Showcase, Case Studies & Performance (Completed)

- [x] Upgrade `ProjectsPage` (`/projects`) and build reusable `ProjectDetails` sections (`/projects/:slug`)
- [x] Implement `React.lazy` + `LazyRoute` (`RouteErrorBoundary` + `Suspense`) and Rolldown vendor chunk splitting

## Milestone 6 — Performance, SEO, Accessibility & Production Readiness (Completed)

- [x] Optimize Framer Motion via `LazyMotion` + `domAnimation` + `m` (`motion-vendor` reduced from `144.82 kB` to `91.96 kB`)
- [x] Trim unused Google Font weights and add `@media print` visibility safety
- [x] Implement global and per-route SEO metadata, canonical links, Open Graph, Twitter cards, `Person`/`WebSite`/`SoftwareApplication`/`CreativeWork` JSON-LD, and full `sitemap.xml`
- [x] Improve WCAG AA contrast on `--color-text-muted`, restore focus on mobile menu Escape, trap/restore focus in `ProjectGallery` lightbox, and add explicit clipboard error feedback in `ContactSection`
- [x] Run `npm audit` (0 vulnerabilities), 8 Vitest suites (45/45 tests), and Playwright browser verification across `360px`–`1440px` (`LCP 160 ms`, `CLS 0.0003`, 0 console/network errors)
- [x] Add [DEPLOYMENT.md](./DEPLOYMENT.md) and update all documentation

## Milestone 7 — Vercel Deployment & Production Launch (Prepared; Pending Owner Auth)

- [x] Add [vercel.json](./vercel.json) (`vite` framework preset, `npm run build`, `dist` output, SPA rewrite excluding static asset routes, caching & security headers)
- [x] Add `.vercel` to [.gitignore](./.gitignore) and HTTPS origin fallback in [src/utils/seo.js](./src/utils/seo.js)
- [x] Expand [DEPLOYMENT.md](./DEPLOYMENT.md) with Vercel CLI & Dashboard steps, SPA rewrite rules, post-deploy URL setup, and asset replacement instructions
- [ ] Owner action: authenticate Vercel CLI (`npx.cmd vercel login`) or push repository to GitHub and deploy via Vercel Dashboard
- [ ] Post-deploy: replace `https://example.com` with assigned `*.vercel.app` URL, redeploy, and verify live production URL

## Milestone R1 — Design Foundation & Visual Identity (Completed)

- [x] Redesign `src/styles/themes.css` and `src/styles/globals.css` with Spatial Systems Studio obsidian dark (`#06070B`) and alabaster light (`#F4F5FA`) palettes, electric blue + violet + controlled lime tokens, glass utilities, and expressive typography scale
- [x] Add reusable motion primitives: `TextMaskReveal.jsx`, `TiltCard.jsx`, `MagneticButton.jsx`
- [x] Redesign core UI primitives (`Button.jsx`, `Badge.jsx`, `SectionHeader.jsx`, `ThemeToggle.jsx`)
- [x] Redesign shell (`Navbar.jsx` floating glass header + drawer, `Footer.jsx` asymmetric editorial band, `RootLayout.jsx` atmospheric stage)
- [x] Verify Vitest suites, production build, and Playwright dark/light responsive screenshots (`360px`–`1440px`)

## Milestone R2 — Interactive 3D Hero & Homepage Upper Flow (Completed)

- [x] Install Three.js (`three`), `@react-three/fiber` v9, and `@react-three/drei` v10 and isolate `three-vendor` chunk in `vite.config.js`
- [x] Build lazy-loaded `HeroScene3D.jsx` (faceted core, counter-rotating orbital rings, connected nodes, particle field, pointer parallax, viewport-paused frameloop) + `HeroFallbackVisual.jsx` + `HeroVisualStage.jsx`
- [x] Redesign `HeroSection.jsx` with kinetic `TextMaskReveal` typography, magnetic CTAs, working Resume action, and animated scroll cue
- [x] Redesign `AboutSection.jsx` with asymmetric editorial composition, gradient-bordered philosophy pull-quote, and unboxed hairline focus index
- [x] Redesign `SkillsSection.jsx` + `SkillConstellation.jsx` with interactive keyboard/touch domain nodes and verified `skills.js` listing
- [x] Verify Vitest suites, production build chunk isolation, and Playwright browser tests + dark/light screenshots across `360px`–`1440px`

## Milestone R3 — Homepage Showcase & Narrative (Completed)

- [x] Redesign `FeaturedProjects.jsx` & `ProjectPreviewMedia.jsx` with flagship `IPL 2026` full-width bento showcase + secondary `QuickBite` (`Team project`, repository-only) and `Flixx` (`Individual project`) split cards using `TiltCard` and semantic `ProjectScopeBadge`
- [x] Redesign `ExperienceSection.jsx` into an unboxed chronological editorial ledger distinguishing `2026` RAMPEX and `2025` RV Tech internships without inventing months
- [x] Redesign `AchievementsSection.jsx` into an asymmetric Freshathon 2024 `EchoPolish` winner spotlight + NPTEL `Design Thinking – A Primer` (`82%` / `Elite + Silver`) typographic distinction plaque
- [x] Redesign `CertificationsSection.jsx` into a split sticky index + hairline credential ledger supporting graceful `Pending Upload` metadata and conditional preview/download actions
- [x] Redesign `ContactSection.jsx` as a signature closing composition with `MagneticButton` email CTA, clipboard copy state, and hairline social channel directory (keeping `EducationSection.jsx` conditional on verified data)
- [x] Verify all unit tests, Vite build chunk isolation, Playwright E2E checks, and dark/light screenshots across `360px`–`1440px`

## Milestone R4 — Projects Archive & Case Study Redesign (Completed)

- [x] Redesign `ProjectsPage.jsx` as an alternating asymmetric editorial archive with `TiltCard`, verified solo/team badges, keyboard-accessible category pills, and conditional external links
- [x] Redesign `ProjectDetailsPage.jsx` and all 9 `src/sections/ProjectDetails/*` modules (`ProjectHero` with breadcrumb navigation + spec strip + oversized `TextMaskReveal` title, unboxed `ProjectOverview` context split, `ProjectFeatures` capability ledger, `ProjectTechStack`, `.workspace-grid-bg` `ProjectArchitecture`, `ProjectContributions` solo/team breakdown, `ProjectGallery` with keyboard-trapped accessible lightbox + `Concept Only` notice, `ProjectChallenges` engineering notes, and `ProjectNavigation` prev/next cards)
- [x] Verify `EchoPolish` strict non-fabrication omissions and `QuickBite` repository-only constraint across unit and E2E tests
- [x] Verify route lazy loading (`ProjectsPage` and `ProjectDetailsPage` isolated, zero `three-vendor` on project routes), dark/light themes, and `360px`–`1440px` responsiveness

## Stage R4A — Reference Visual Foundation & Homepage Redesign (Completed)

- [x] Apply reference Space-Navy + Royal-Blue + Violet + Cyan palette across Dark & Light themes (`themes.css`, `globals.css`, `theme.js`, `index.html`)
- [x] Upgrade `Navbar.jsx` with `SN` circular mark, top scroll progress hairline, single-line section links including `#coding` and conditional `#education`, plus matching `Footer.jsx`
- [x] Rebuild `HeroSection.jsx` with verified identity/CTAs/email left and illustrative `HeroDeveloperCard.jsx` (`Profile.java` + verified counts) right above subtle lazy 3D backdrop (`HeroVisualStage.jsx`)
- [x] Align `AboutSection.jsx`, conditional `EducationSection.jsx`, `SkillsSection.jsx` (6 categories, zero % bars), `FeaturedProjects.jsx`, `ExperienceSection.jsx` (centered vertical gradient timeline), `AchievementsSection.jsx`, `CertificationsSection.jsx`, new `CodingProfilesSection.jsx`, and `ContactSection.jsx`

## Stage R4B — Cursor Animation & Interaction System (Pending Approval)

## Stage R4C — Projects Archive & Case Study Redesign (Pending Approval)

## Milestone R5 — Responsive Refinement, Performance, Accessibility & Full Regression (Pending Approval)
