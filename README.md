# SANGARA. — Personal Developer Portfolio

**Tagline:** Engineer. Builder. Problem Solver.  
**Owner:** Sangara Narayanan S — Java Full Stack Developer (`Software Engineer | Problem Solver`)  
**Concept:** Engineer's Digital Workspace

## Overview

SANGARA. is a modular React frontend application built to communicate software engineering craft, clean architecture, and product clarity.

- **Milestone 1 (Completed):** React 19 + Vite + Tailwind CSS v4 foundation, routing, flash-free dark/light theme system, and Vitest/RTL test harness.
- **Milestone 5 (Completed):** Project archive (`/projects`) with category filters, reusable case-study route (`/projects/:slug`), shared `ProjectPreviewMedia`, `React.lazy` route splitting + `LazyRoute` error boundary, and Playwright E2E suite.
- **Milestone 6 (Completed):** `LazyMotion` (`domAnimation`) motion optimization, trimmed Google Font weights, dynamic SEO metadata + JSON-LD + updated `sitemap.xml`, WCAG AA contrast & focus management fixes, clipboard failure feedback, Core Web Vitals checks, `npm audit` verification, and [DEPLOYMENT.md](./DEPLOYMENT.md).

## Tech Stack

- **UI Runtime:** React 19 (JavaScript / JSX)
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + semantic CSS custom properties
- **Routing:** React Router DOM
- **Motion:** Framer Motion (`<MotionConfig reducedMotion="user">`)
- **Icons:** Lucide React
- **Testing:** Vitest + React Testing Library + jsdom (Playwright planned for Milestone 5 E2E)

## Getting Started

### Prerequisites

- Node.js 20+ (verified on Node v24.16.0)
- npm 10+

### Installation & Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run unit and integration tests
npm test

# Run tests in watch mode
npm run test:watch

# Build production bundle
npm run build

# Preview production build
npm run preview

# Run Playwright browser E2E tests
npm run test:e2e
```

> Note on Windows PowerShell: if execution policy restricts `npm.ps1`, run `npm.cmd <command>` instead.

## Project Documentation

- [ARCHITECTURE.md](./ARCHITECTURE.md) — Modular structure, routing, component responsibilities, and data flow
- [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) — Theme tokens, typography, layout primitives, and accessibility rules
- [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md) — Milestone breakdown and progress tracking
- [ASSET_GUIDE.md](./ASSET_GUIDE.md) — Expected locations and filenames for owner resume, profile photo, project screenshots, and certificates
- [DEPLOYMENT.md](./DEPLOYMENT.md) — Production domain setup, SPA rewrite rules, caching headers, and release checklist
