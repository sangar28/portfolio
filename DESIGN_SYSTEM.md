# Design System — SANGARA. (Spatial Systems Studio)

## 1. Visual Identity

- **Brand:** `SANGARA.` — Sangara Narayanan S (`Java Full Stack Developer` | `Software Engineer | Problem Solver`)
- **Concept:** **Spatial Systems Studio** — deep obsidian dark primary experience paired with an intentional alabaster light adaptation, layered atmospheric depth, expressive Space Grotesk display typography, and selective translucent glass surfaces.

## 2. Color Tokens

Defined in `src/styles/themes.css` and exposed to Tailwind CSS v4 via `@theme inline` in `src/styles/globals.css`.

### Dark Theme (`[data-theme="dark"]`, Primary Visual Experience)

| Token | Value | Usage |
| --- | --- | --- |
| `--color-bg` | `#06070B` | Deep obsidian canvas |
| `--color-surface` | `#0D111C` | Primary panels and cards |
| `--color-surface-elevated` | `#141A29` | Interactive pills and secondary surfaces |
| `--color-surface-muted` | `#090B12` | Footer and recessed bands |
| `--color-surface-glass` | `rgba(13, 17, 28, 0.74)` | Floating glass navbar & drawer |
| `--color-primary` | `#4E8CFF` | Electric blue primary actions & focus accents |
| `--color-primary-hover` | `#6CA3FF` | Primary hover state |
| `--color-primary-contrast` | `#060B18` | Text on primary-filled buttons |
| `--color-secondary` / `-text` | `#8B5CF6` / `#B79BFF` | Violet secondary spatial accent & badges |
| `--color-accent` / `-text` | `#B8F36B` | Controlled lime live-signal indicator |
| `--color-success` / `-text` | `#34D399` / `#6EE7B7` | Positive status badges |
| `--color-warning` / `-text` | `#FBBF24` / `#FCD34D` | Pending asset status badges |
| `--color-text` / `-secondary` / `-muted` | `#F2F5FF` / `#A8B4CF` / `#8A98B5` | WCAG AA accessible text hierarchy |
| `--color-border` / `--color-border-strong` | `rgba(148, 163, 184, 0.14)` / `0.26` | Hairline structural borders |
| `--color-focus-ring` | `#B8F36B` | `:focus-visible` accessibility outline |

### Light Theme (`[data-theme="light"]`, Intentional Adaptation)

| Token | Value | Usage |
| --- | --- | --- |
| `--color-bg` | `#F4F5FA` | Cool alabaster canvas |
| `--color-surface` | `#FFFFFF` | Primary panels and cards |
| `--color-surface-elevated` | `#ECEFF6` | Interactive pills and hover surfaces |
| `--color-surface-muted` | `#E6E9F2` | Footer and recessed bands |
| `--color-surface-glass` | `rgba(255, 255, 255, 0.82)` | Floating glass navbar & drawer |
| `--color-primary` / `-hover` | `#2459D8` / `#1B46B3` | Electric royal blue actions |
| `--color-primary-contrast` | `#FFFFFF` | Text on primary-filled buttons |
| `--color-secondary` / `-text` | `#6D3FE0` / `#5A2EC7` | Violet secondary accent & badges |
| `--color-accent` / `-text` | `#5F9224` / `#466E18` | Controlled botanical lime accent |
| `--color-text` / `-secondary` / `-muted` | `#0B0F1A` / `#425066` / `#526075` | WCAG AA accessible text hierarchy |
| `--color-border` / `--color-border-strong` | `rgba(15, 23, 42, 0.10)` / `0.22` | Hairline structural borders |
| `--color-focus-ring` | `#2459D8` | `:focus-visible` accessibility outline |

## 3. Typography & Utilities

- **Headings (`--font-heading`):** `Space Grotesk` (`600`, `700`), `-0.03em` tracking (`-0.035em` on `.display-heading`), `1.03–1.1` line-height.
- **Body (`--font-body`):** `Inter` (`400`, `500`, `600`), `1.65` line-height.
- **Technical Labels (`--font-mono` / `.tech-label`):** `JetBrains Mono` (`400`, `500`, `600`), `0.75rem`, uppercase, `0.1em` letter-spacing.
- **Atmospheric & Glass Utilities:** `.workspace-grid-bg` (`48px` coordinate grid), `.workspace-radial-glow` (non-repeating electric-blue, violet, and subtle lime atmospheric radial mesh), `.glass-panel` (`backdrop-filter: blur(14px)`), `.gradient-text-spatial`.

## 4. Layout & Reusable Primitives (Milestone R1)

- **Floating Glass `Navbar`:** Translucent pill-container header with geometric brand emblem, pill-tab route navigation, `ThemeToggle`, `Download Resume`, and floating glass mobile drawer with Escape focus restoration.
- **Editorial `Footer`:** Asymmetrical 12-column closing band with top ambient hairline gradient, oversized `SANGARA.` wordmark, violet title badge, direct `mailto:` pill, and external profile pills.
- **UI Primitives:** Full-pill `Button` (`primary`, `secondary`, `outline`, `ghost`), `Badge` (`default`, `primary`, `violet`, `success`, `warning`), editorial `SectionHeader` (`TextMaskReveal` + accent dot eyebrow), and pill `ThemeToggle`.
- **Motion Primitives:** `Reveal`, `TextMaskReveal`, `TiltCard`, and `MagneticButton` (using `m` from `framer-motion` under `<LazyMotion features={domAnimation}>`, automatically bypassing pointer effects on coarse pointers and reduced motion).
