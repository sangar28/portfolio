# Design System — SANGARA.

## 1. Visual Identity

- **Brand:** `SANGARA.` — Sangara Narayanan S (`Java Full Stack Developer` | `Software Engineer | Problem Solver`)
- **Concept:** Engineer's Digital Workspace
- **Aesthetic:** Editorial precision paired with subtle technical grid geometry, crisp hairline borders, restrained radial glow, controlled shadows, and high-contrast typography without heavy glassmorphism.

## 2. Color Tokens

Defined in `src/styles/themes.css` and exposed to Tailwind CSS v4 via `@theme inline` in `src/styles/globals.css`.

### Dark Theme (`[data-theme="dark"]`, Default Fallback)

| Token | Value | Usage |
| --- | --- | --- |
| `--color-bg` | `#0B0F19` | Primary viewport background |
| `--color-surface` | `#141B2A` | Cards, panels, mobile drawer |
| `--color-surface-elevated` | `#1A2336` | Hover states, secondary buttons, badges |
| `--color-surface-muted` | `#0F1524` | Footer and secondary bands |
| `--color-primary` | `#4D8DFF` | Primary actions, active links, key accents |
| `--color-primary-hover` | `#6BA1FF` | Interactive hover for primary buttons |
| `--color-primary-soft` | `rgba(77, 141, 255, 0.14)` | Soft active tint |
| `--color-primary-contrast` | `#081226` | Text on primary-filled surfaces |
| `--color-accent` | `#B8F36B` | Technical highlights, status indicators |
| `--color-accent-text` | `#B8F36B` | Accessible accent text on dark surfaces |
| `--color-success` / `-text` / `-soft` | `#34D399` / `#6EE7B7` / `14%` | Positive status badges & confirmations |
| `--color-warning` / `-text` / `-soft` | `#FBBF24` / `#FCD34D` / `14%` | Caution / pending status badges |
| `--color-text` | `#EEF2FF` | Primary headings and body copy |
| `--color-text-secondary` | `#A6B3CC` | Supporting descriptions |
| `--color-text-muted` | `#8D9BB8` | Captions and metadata (WCAG AA on elevated surfaces) |
| `--color-border` / `--color-border-strong` | `rgba(148, 163, 184, 0.16)` / `0.30` | Structural borders |
| `--color-focus-ring` | `#B8F36B` | `:focus-visible` accessibility outline |

### Light Theme (`[data-theme="light"]`)

| Token | Value | Usage |
| --- | --- | --- |
| `--color-bg` | `#F7F8FC` | Primary viewport background |
| `--color-surface` | `#FFFFFF` | Cards, panels, mobile drawer |
| `--color-surface-elevated` | `#F0F3FA` | Nested chips, hover surfaces |
| `--color-surface-muted` | `#E9EEF8` | Footer and subtle secondary bands |
| `--color-primary` | `#2463D8` | Primary actions, active links, key accents |
| `--color-primary-hover` | `#1B4EB3` | Interactive hover for primary buttons |
| `--color-primary-soft` | `rgba(36, 99, 216, 0.10)` | Soft active tint |
| `--color-primary-contrast` | `#FFFFFF` | Text on primary-filled surfaces |
| `--color-accent` | `#75A832` | Technical highlights, status dots |
| `--color-accent-text` | `#4F771E` | WCAG-compliant accent text on light surfaces |
| `--color-success` / `-text` / `-soft` | `#16A34A` / `#15803D` / `10%` | Positive status badges |
| `--color-warning` / `-text` / `-soft` | `#D97706` / `#B45309` / `11%` | Caution / pending status badges |
| `--color-text` | `#0E1525` | Primary headings and body copy |
| `--color-text-secondary` | `#475569` | Supporting descriptions |
| `--color-text-muted` | `#526075` | Captions and metadata (WCAG AA on elevated surfaces) |
| `--color-border` / `--color-border-strong` | `rgba(15, 23, 42, 0.11)` / `0.22` | Structural borders |
| `--color-focus-ring` | `#2463D8` | `:focus-visible` accessibility outline |

## 3. Typography

Loaded via Google Fonts in `index.html` with `display=swap`, trimmed font weights, and system fallbacks:

- **Headings (`--font-heading` / `font-heading`):** `Space Grotesk` (`600`, `700`), `-0.025em` tracking, `1.15` line-height
- **Body (`--font-body` / `font-sans`):** `Inter` (`400`, `500`, `600`), `1.65` line-height
- **Technical Labels (`--font-mono` / `font-mono` / `.tech-label`):** `JetBrains Mono` (`400`, `500`, `600`), `0.75rem`, weight `500`, uppercase, `0.08em` letter-spacing

## 4. Layout, Spacing & Primitives

- `Container`: `max-w-4xl` (`narrow`), `max-w-6xl` (`default`), `max-w-7xl` (`wide`) with `px-4 sm:px-6 lg:px-8`.
- `SectionContainer`: `py-12 sm:py-16 lg:py-20` with `scroll-mt-20` (paired with `scroll-padding-top: calc(var(--header-height) + 1rem)` on `html`) for accurate sticky-header anchor alignment.
- `Button`: Variants `primary`, `secondary`, `outline`, `ghost`; sizes `sm`, `md`, `lg`; supports `disabled`, `loading`, `leftIcon`, `rightIcon`, internal `to`, and external `href`.
- `IconButton`: Accessible icon-only trigger with required `aria-label`.
- `Badge`: Variants `default`, `primary`, `success`, `warning`.
- `SectionHeader`: Standardized eyebrow, heading (`h2` default, configurable via `as`), description, and left/center alignment.
- **Homepage Section Rhythm (`Hero`, `About`, `Skills`, `Projects`, `Experience`, `Achievements`, `Certifications`, `Education`, `Contact`):** Separated by hairline `border-b border-border/70` rules; `HeroSection` pairs a 7-column editorial text block with a 5-column `HeroVisual` specification card (`EngineerProfile.java`), `SkillCategory` uses mapped Lucide icons without proficiency bars, `FeaturedProjects` uses distinct CSS concept previews (`PROJECT // 01`–`03`) until screenshots are supplied, `ExperienceSection` renders a vertical timeline rail on desktop and stacked cards on mobile, `AchievementsSection` pairs an asymmetric project spotlight with an academic metric panel, `CertificationsSection` renders asset-aware placeholders for pending uploads, and `ContactSection` pairs `mailto:` + clipboard copy actions with verified social channels.
- **Project Archive & Case Studies (`/projects`, `/projects/:slug`):** Category filter buttons use `aria-pressed` state tokens; `ProjectPreviewMedia` renders shared CSS interface concepts (`IPL 2026`, `QuickBite`, `Flixx`, `EchoPolish`) explicitly labeled `Concept Only` until real screenshots exist; `ProjectArchitecture` uses responsive arrow-connected layer cards; `ProjectGallery` supports lazy-loaded screenshots and an Escape-dismissible `role="dialog"` lightbox.
- **Lazy Route States:** `Reveal` supports `triggerOnMount` for route-mounted archive and case-study sections so below-the-fold content never remains hidden before scrolling, and `LazyRoute` renders a subtle `role="status"` surface placeholder during async chunk resolution.

## 5. Theme Initialization & Persistence

1. Pre-paint inline script in `index.html` resolves `localStorage.getItem('sangara-theme')` or falls back to `prefers-color-scheme: light` / `dark`.
2. Sets `data-theme`, `style.colorScheme`, and `<meta name="theme-color">` prior to React mount to avoid FOUC.
3. `ThemeProvider` syncs DOM attributes, persists user toggles, and tracks OS theme changes when no manual preference exists.
4. `ThemeToggle` provides keyboard-accessible dark/light switching (`aria-label`, `aria-pressed`).

## 6. Motion & Accessibility Rules

- `<MotionConfig reducedMotion="user">` wraps the application root.
- `Reveal` checks `useReducedMotion()` and `IntersectionObserver` support before applying subtle entrance transitions (`amount: 'some'`), ensuring content is never stuck hidden if JavaScript or observation fails.
- CSS `@media (prefers-reduced-motion: reduce)` disables smooth scrolling and collapses transition/animation durations.
