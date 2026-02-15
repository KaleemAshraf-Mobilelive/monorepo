# Implementation Plan: PodStream - Modern Podcast Site Pages

**Branch**: `1-podcast-pages` | **Date**: 2026-02-09 | **Spec**: [spec.md](./spec.md)  
**Input**: Feature specification from `/specs/1-podcast-pages/spec.md`

## Summary

Build a modern, aesthetic static podcast website with Next.js (SSG mode) featuring a landing page with featured episodes, browsable episode index (20 mocked episodes), episode detail pages with audio player, FAQ accordion, and About page. All content is mocked/embedded—zero external dependencies. Site is fully responsive (mobile-first from 320px), accessible (WCAG 2.1 AA), and performance-optimized (FCP ≤2s, CLS ≤0.1, LCP ≤4s, Lighthouse ≥90).

**Technical approach**: Next.js with `next/image` for optimized images, TypeScript for type safety, Tailwind CSS for responsive styling, Playwright for visual E2E testing, axe-core for accessibility audits. Data stored as TypeScript constants/JSON. Builds to static HTML/CSS/JS for deployment on CDN hosting (Vercel, Netlify, etc.).

## Technical Context

**Language/Version**: TypeScript 5.x, JavaScript ES2021+  
**Primary Dependencies**: Next.js 14+ (Static Site Generation), React 18+, Tailwind CSS 3.x, TypeScript, next/image for optimization  
**Storage**: TypeScript constants/JSON files (embedded data); no backend, no database  
**Testing**: Jest (unit/component tests), Playwright (visual E2E tests), axe-core (accessibility), next/image lint (performance)  
**Target Platform**: Static web (deployed to CDN); works on all modern browsers (Chrome, Firefox, Safari, Edge) and mobile browsers  
**Project Type**: Web (frontend-only Next.js static site)  
**Performance Goals**: FCP ≤2s on 4G, CLS ≤0.1, LCP ≤4s, Lighthouse ≥90 on all pages  
**Constraints**: Zero external API calls, zero database, zero server-side processing (all static), responsive design 320px+, WCAG 2.1 AA compliance mandatory  
**Scale/Scope**: 5 pages (landing, episodes index, 20 episode detail pages, FAQ, About), ~15-20 React components, ~800-1000 LOC

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] **Web Standards**: Next.js enforces semantic HTML; Tailwind CSS defaults to valid CSS3; TypeScript strict mode; ESLint rules enforced
- [x] **Performance**: Explicit targets FCP ≤2s, CLS ≤0.1, LCP ≤4s; next/image + next/font auto-optimize; static HTML pre-built; no runtime bloat
- [x] **Responsive Design**: Tailwind CSS mobile-first utility classes; tested at 320px, 768px, 1024px breakpoints; touch targets ≥48px via Tailwind sizing
- [x] **Accessibility**: WCAG 2.1 AA built-in via semantic HTML, ARIA labels, axe-core testing in CI; keyboard navigation tested; screen reader compatible
- [x] **Content/Metadata**: Episode metadata in JSON/TypeScript; schema.org JSON-LD ready; OpenGraph tags for social sharing; RSS structure prepared

**✅ ALL GATES PASS** - Feature aligns with all PodStream Constitution v1.0.1 principles (static site, no backend, fully responsive, accessibility-first).

## Project Structure

### Documentation (this feature)

```text
specs/1-podcast-pages/
├── plan.md              # This file (implementation plan)
├── spec.md              # Feature specification
├── research.md          # Phase 0 output (pending)
├── data-model.md        # Phase 1 output (pending)
├── quickstart.md        # Phase 1 output (pending)
├── contracts/           # Phase 1 output (pending)
│   ├── episode.schema.json
│   ├── podcast.schema.json
│   └── components.interface.md
└── checklists/
    └── requirements.md
```

### Source Code (repository root)

```text
.
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
├── jest.config.js
├── playwright.config.ts
├── .eslintrc.json
│
├── public/
│   ├── images/
│   │   ├── episodes/              # Episode artwork (20 images)
│   │   ├── hosts/                 # Host photos
│   │   └── logo/                  # Site branding
│   └── fonts/                      # Via next/font
│
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Root layout (header, footer, nav)
│   │   ├── page.tsx               # Landing page (route: /)
│   │   │
│   │   ├── episodes/
│   │   │   ├── page.tsx           # Episodes index (route: /episodes)
│   │   │   ├── [slug]/
│   │   │   │   └── page.tsx       # Episode detail (route: /episodes/[slug])
│   │   │   └── page.module.css    # Episodes-specific styles (if needed)
│   │   │
│   │   ├── faq/
│   │   │   └── page.tsx           # FAQ page (route: /faq)
│   │   │
│   │   ├── about/
│   │   │   └── page.tsx           # About page (route: /about)
│   │   │
│   │   └── globals.css            # Global Tailwind styles
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Navigation.tsx
│   │   │   └── Breadcrumb.tsx
│   │   │
│   │   ├── episode/
│   │   │   ├── EpisodeCard.tsx    # Reusable episode card (landing + index)
│   │   │   ├── FeaturedEpisode.tsx # Featured section on landing
│   │   │   ├── EpisodePlayer.tsx   # Audio player (detail page)
│   │   │   └── EpisodeDetail.tsx   # Full episode content (detail page)
│   │   │
│   │   ├── faq/
│   │   │   ├── FAQAccordion.tsx   # Accordion container
│   │   │   └── FAQItem.tsx        # Individual Q&A item
│   │   │
│   │   ├── about/
│   │   │   ├── HostBio.tsx        # Host card
│   │   │   └── SocialLinks.tsx    # Social icons
│   │   │
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Image.tsx          # next/image wrapper with fallbacks
│   │   │   └── ResponsiveGrid.tsx # Mobile-first grid layouts
│   │   │
│   │   └── SEO.tsx                 # Meta tags, OpenGraph, schema.org JSON-LD
│   │
│   ├── data/
│   │   ├── episodes.ts            # 20 mocked episodes (TypeScript constants)
│   │   ├── hosts.ts               # Podcast hosts data
│   │   ├── podcast-meta.ts        # Podcast metadata (title, mission, etc.)
│   │   └── faq.ts                 # FAQ questions & answers
│   │
│   ├── lib/
│   │   ├── utils.ts               # Utility functions (date formatting, slug generation)
│   │   ├── seo.ts                 # SEO helper functions
│   │   └── constants.ts           # App-wide constants
│   │
│   └── types/
│       └── index.ts               # TypeScript interfaces (Episode, Host, etc.)
│
├── tests/
│   ├── unit/
│   │   ├── __tests__/
│   │   │   ├── episode.test.ts
│   │   │   ├── utils.test.ts
│   │   │   └── components.test.tsx
│   │   └── setup.ts
│   │
│   ├── e2e/
│   │   ├── landing.spec.ts        # Landing page E2E
│   │   ├── episodes.spec.ts       # Episodes index + detail E2E
│   │   ├── faq.spec.ts            # FAQ accordion E2E
│   │   ├── about.spec.ts          # About page E2E
│   │   └── accessibility.spec.ts  # Axe-core a11y audit
│   │
│   └── fixtures/
│       └── mock-data.ts           # Test data fixtures
│
└── .github/
    └── workflows/
        ├── build.yml              # Next.js static build validation
        ├── test.yml               # Unit + E2E tests
        ├── a11y.yml               # Accessibility scanning (axe)
        └── performance.yml        # Lighthouse CI
```

**Structure Decision**: Single Next.js project (SSG mode) with modular component structure. No backend or API folder needed—all data is embedded in `src/data/`. Content pages use App Router with dynamic routes for episodes (`[slug]`). Minimal test infrastructure (unit + E2E) per PodStream static-site requirements. All static assets optimized via next/image and next/font.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations identified. Static site architecture (Next.js SSG + embedded data) fully satisfies all PodStream Constitution principles and simplifies deployment vs. full-stack approach.

### Justification Summary

| Decision | Rationale | Alternative Rejected |
|----------|-----------|---------------------|
| Next.js SSG (not CSR/SSR) | Pre-built static HTML for maximum performance, zero server cost, simple CDN deployment | Next.js SSR/CSR would require runtime overhead contrary to performance-first principle |
| Embedded data (not API) | Mocked requirement explicit in spec; embedded TypeScript constants faster than fetch calls; simpler deployment | Headless CMS/API would add complexity, external dependency, build delays |
| Tailwind CSS (not custom CSS) | Mobile-first utility classes, built-in accessibility defaults (focus rings, contrast), faster prototyping | Hand-written CSS more verbose, harder to maintain responsive design consistency |
| Playwright + Jest (not single test runner) | Jest for unit tests (fast feedback), Playwright for E2E (verifies real user journeys); focuses on critical paths per spec | Test pyramid recommended; E2E-only approach would miss component bugs; unit-only misses integration issues |

---

## Out of Scope (Phase 1 Planning)

The following will be determined in Phase 0 research (research.md) and Phase 1 design (data-model.md, contracts/):

- **Research Phase 0** (to be executed):
  - Next.js 14+ App Router best practices for static export
  - Tailwind CSS v3 responsive design patterns
  - next/image optimization for artwork (WebP, AVIF)
  - Audio player library comparison (HTML5 Audio vs. HTML5 Video, react-h5-audio-player, or custom)
  - Accessibility testing approach (axe-core in CI, WAVE, manual WCAG 2.1 AA validation)
  - Deployment platform (Vercel auto-deploy vs. Netlify vs. manual CDN)
  - Performance monitoring (Lighthouse CI, Web Vitals, Sentry)
  - SEO & social sharing (Open Graph, JSON-LD schema, RSS feed generation)

- **Design Phase 1** (to be completed):
  - Complete data models (Episode, Host, PodcastMetadata, FAQItem)
  - Component interface contracts (prop types, event handlers)
  - API/mock data schemas (JSON structure for episodes.ts, faq.ts, hosts.ts)
  - Visual design system (Tailwind theme configuration, component variants)
  - Accessibility implementation patterns (ARIA, keyboard navigation, focus management)

---

**Version**: 1.0.0 (Draft) | **Last Updated**: 2026-02-09 | **Next Steps**: Execute Phase 0 research → Phase 1 design → Phase 2 task breakdown
