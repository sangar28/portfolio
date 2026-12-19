# Architecture — SANGARA.

## 1. Architectural Goals

The application follows a strict separation of concerns so presentation, navigation, theme state, and domain content evolve independently:

1. **Data separated from presentation:** All portfolio entities (`profile`, `codingProfiles`, `projects`, `skills`, `experience`, `achievements`, `certificates`) live in `src/data/*.js` as structured JavaScript modules.
2. **Centralized design tokens:** Components reference semantic Tailwind v4 theme utilities backed by CSS custom properties in `src/styles/themes.css` rather than hardcoded hex values.
3. **Decoupled routing:** Route definitions live in `src/app/router.jsx` (`routes` array + `createBrowserRouter`), making routes testable with `createMemoryRouter` without duplicating configuration.
4. **Minimal global state:** Only theme state uses React Context (`ThemeProvider` + `useTheme`); navigation drawer and scroll state remain local.
5. **Accessibility and reduced motion by default:** Semantic landmarks (`header`, `nav`, `main`, `footer`), skip-link navigation, keyboard focus indicators, `<MotionConfig reducedMotion="user">`, and reduced-motion-safe `Reveal` / scroll utilities.

## 2. Directory Structure

```text
src/
  app/
    App.jsx                 # Root composition: ThemeProvider, MotionConfig, RouterProvider
    router.jsx              # Route table and browser router instance
  components/
    common/                 # Cross-cutting primitives (ThemeProvider, SkipLink, ScrollToTop,
                            # ExternalLink, SectionContainer, Reveal, TextMaskReveal,
                            # TiltCard, MagneticButton, LazyRouteBoundary)
    layout/                 # Application frame (RootLayout, Footer)
    navigation/             # Responsive sticky Navbar with mobile drawer
    ui/                     # Reusable UI primitives (Button, IconButton, Badge,
                            # SectionHeader, Container, ThemeToggle, WorkspaceCard)
  sections/                 # Feature sections composed by pages
    Hero/
      HeroSection.jsx       # Kinetic hero typography, actions, scroll cue, and 3D stage (#hero)
      HeroVisualStage.jsx   # Responsive/WebGL/reduced-motion 3D boundary & fallback switcher
      HeroScene3D.jsx       # Lazy-loaded React Three Fiber + Drei 3D System Core
      HeroFallbackVisual.jsx # Zero-GPU SVG/CSS orbital centerpiece fallback
    About/
      AboutSection.jsx      # Asymmetric editorial bio, philosophy, and focus index (#about)
    Skills/
      SkillsSection.jsx     # Interactive skill constellation + architectural index (#skills)
      SkillConstellation.jsx # Accessible SVG/button node network driven by skills.js
    Projects/
      FeaturedProjects.jsx  # 3-project homepage preview & View All CTA (#projects)
      ProjectPreviewMedia.jsx # Shared concept/screenshot preview renderer
    ProjectDetails/         # Reusable case-study section modules (/projects/:slug)
      ProjectHero.jsx
      ProjectOverview.jsx
      ProjectFeatures.jsx
      ProjectTechStack.jsx
      ProjectArchitecture.jsx
      ProjectContributions.jsx
      ProjectGallery.jsx
      ProjectChallenges.jsx
      ProjectNavigation.jsx
    Experience/
      ExperienceSection.jsx # Vertical internship timeline (#experience)
    Achievements/
      AchievementsSection.jsx # Freshathon 2024 spotlight & NPTEL distinction (#achievements)
    Certifications/
      CertificationsSection.jsx # 6-item credential library with asset availability checks (#certifications)
    Education/
      EducationSection.jsx  # Conditional data-driven academic section (#education)
    Contact/
      ContactSection.jsx    # Mailto CTA, copy-email action, and social channels (#contact)
  pages/                    # Route-level page compositions
    HomePage.jsx
    ProjectsPage.jsx
    ProjectDetailsPage.jsx
    NotFoundPage.jsx
  data/                     # Centralized verified domain content modules
    profile.js
    codingProfiles.js
    projects.js
    skills.js
    experience.js
    achievements.js
    certificates.js
    education.js
  hooks/                    # Reusable hooks (useTheme, usePageMetadata, useDocumentTitle, useActiveSection)
  utils/                    # Pure utilities (theme.js, scroll.js, seo.js, cn.js)
  styles/                   # Global styles and CSS token definitions
    globals.css
    themes.css
  main.jsx                  # React DOM entry point

public/
  assets/
    profile/                # Profile avatar target directory
    projects/               # Per-project screenshot directories (ipl-2026, quickbite, flixx, echopolish)
    certificates/           # Owner certificate files target directory
  documents/                # Downloadable documents (resume.pdf target location)
  favicon.svg
  robots.txt
  sitemap.xml

tests/
  setup.js                  # Vitest + Testing Library setup and matchMedia mock
  theme.test.jsx            # Theme initialization, persistence, and toggle tests
  routing.test.jsx          # Route resolution and cross-route navigation tests
  shell.test.jsx            # Navbar, mobile drawer, Footer, UI primitives, and Reveal tests
  homepage.test.jsx         # Hero, About, Skills, FeaturedProjects, and theme tests
  milestone4.test.jsx       # Experience, Achievements, Certifications, Education, Contact, and anchor tests
  milestone5.test.jsx       # Project archive filtering, case-study sections, lazy boundary, and gallery tests
  milestone6.test.jsx       # Metadata, JSON-LD, sitemap, focus management, reduced motion, clipboard tests
  data.test.js              # Centralized data integrity and non-fabrication checks

e2e/
  portfolio.spec.js         # Playwright end-to-end verification across 360px–1440px viewports
```

## 3. Component & Layer Responsibilities

- **`src/app/`**: Wires providers and router without UI layout logic.
- **`src/components/layout/`**: Owns page shell structure (`RootLayout` with `ScrollToTop`, `SkipLink`, `Navbar`, `<main id="main-content">`, `Outlet`, and `Footer`). Individual pages and sections own their `SectionContainer` / `Container` framing so full-bleed section dividers and consistent horizontal gutters work without nested padding.
- **`src/components/navigation/`**: `Navbar` renders desktop section links (`Home`, `#about`, `#skills`, `#projects`, `#experience`, `#achievements`, `#contact`), `ThemeToggle`, `Download Resume` CTA, scroll state styling, active section highlighting, and accessible mobile drawer.
- **`src/components/ui/`**: Theme-aware, domain-agnostic primitives (`Button`, `IconButton`, `Badge`, `SectionHeader`, `Container`, `ThemeToggle`, `WorkspaceCard`).
- **`src/components/common/`**: Cross-cutting helpers and motion primitives (`ThemeProvider`, `SkipLink`, `ScrollToTop`, `ExternalLink`, `SectionContainer`, `Reveal`, `TextMaskReveal`, `TiltCard`, `MagneticButton`, `LazyRouteBoundary`).
- **`src/pages/`**: Thin route views that set document metadata (`usePageMetadata`) and compose sections/cards.
- **`src/sections/`**: Self-contained homepage and feature sections (`HeroSection` + lazy `HeroVisualStage` / `HeroScene3D` / `HeroFallbackVisual`, asymmetric `AboutSection`, interactive `SkillsSection` + `SkillConstellation`, flagship bento `FeaturedProjects` + `ProjectPreviewMedia`, editorial `ExperienceSection`, `AchievementsSection`, `CertificationsSection`, conditional `EducationSection`, `ContactSection`) consuming centralized `src/data/*.js` modules.
- **`src/data/`**: Single source of truth for verified portfolio content.
- **`src/utils/`**: Pure helpers for theme (`theme.js`), reduced-motion-safe scroll (`scroll.js`), SEO metadata (`seo.js`), and class composition (`cn.js`).

## 4. Routing, Lazy Loading & Chunk Strategy

| Path | Component | Loading Strategy | Purpose |
| --- | --- | --- | --- |
| `/` | `HomePage` | Eager | Primary workspace landing route (supports `/#section` anchor scrolling) |
| `/projects` | `ProjectsPage` | `React.lazy` + `LazyRoute` | Filterable engineering project archive |
| `/projects/:slug` | `ProjectDetailsPage` | `React.lazy` + `LazyRoute` | Reusable data-driven project case-study route |
| `*` | `NotFoundPage` | `React.lazy` + `LazyRoute` | Accessible custom 404 fallback |

- Secondary routes (`/projects`, `/projects/:slug`, `*`) are lazy-loaded via `React.lazy` and wrapped in `LazyRoute` (`RouteErrorBoundary` + `Suspense`) so case-study code is excluded from the initial homepage bundle and chunk-load errors recover gracefully.
- `HeroVisualStage` lazily imports `HeroScene3D` only on desktop viewports with WebGL support and normal motion preferences; Three.js / R3F / Drei stay isolated in `three-vendor` and never load on `/projects`, `/projects/:slug`, mobile viewports, or reduced-motion sessions.
- `vite.config.js` configures `build.rolldownOptions.output.codeSplitting.groups` to separate `react-vendor` (`react`, `react-dom`, `react-router-dom`), `motion-vendor` (`framer-motion`), and `three-vendor` (`three`, `@react-three/*`, `three-stdlib`).
- When a section anchor (`/#about`, `/#projects`, etc.) is clicked from another route (such as `/projects`), React Router navigates to `/` with the hash and `ScrollToTop` scrolls cleanly to the matching element ID while respecting sticky header offset (`scroll-padding-top` / `scroll-mt-20`).

## 5. Testing Strategy

- **Unit & Integration (Vitest + RTL + jsdom):** 8 test suites (45 tests) verify theme resolution, lazy routing, navbar/mobile drawer focus restoration, footer attributes, homepage sections, SEO metadata/JSON-LD/sitemap consistency, conditional data rendering, clipboard error feedback, and error boundaries.
- **Browser E2E (Playwright + Chrome):** `e2e/portfolio.spec.js` verifies live rendering across `360px`, `390px`, `768px`, `1024px`, `1280px`, and `1440px` viewports, dark/light theme persistence, archive filtering, all 4 case studies, browser history navigation, mobile menu interactions, missing-asset safety, zero console errors, and zero failed local requests.
