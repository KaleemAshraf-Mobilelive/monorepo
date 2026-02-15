<!-- 
SYNC IMPACT REPORT - PodStream Constitution v1.0.1
=====================================================

VERSION BUMP RATIONALE: 
- PATCH update (1.0.0 → 1.0.1): Technology stack refinement - static site (no backend/database)
- Clarification of deployment strategy; all principles remain unchanged
- Simplifies governance for JAMstack architecture

CHANGES IN v1.0.1:
✅ Technology Stack sections updated:
  - REMOVED: Backend section (no server-side infrastructure)
  - REMOVED: Database section (no persistent data storage)
  - UPDATED: Content Delivery - emphasizes static asset optimization, build output caching
  - UPDATED: Testing - focuses on static generation, link validation, feed generation tests
  - UPDATED: Monitoring - frontend-only RUM, build-time performance analysis

✅ Development Workflow refinements:
  - REMOVED: Backend approval requirement (no server component)
  - REMOVED: Contract tests for APIs (static site only)
  - UPDATED: Code review simplified (TypeScript, accessibility focus)
  - UPDATED: Deployment gates - emphasize build verification, static analysis

PRINCIPLES: All 5 core principles remain unchanged and fully applicable

DEPLOYMENT MODEL:
- Static site generation (Hugo, NextJS static export, Astro, or similar)
- Version control: Podcast metadata + content in Git (YAML/Markdown)
- Host: CDN + static file hosting (Vercel, Netlify, AWS S3 + CloudFront, or GitHub Pages)
- Build triggers: RSS feed generation on content updates; automated via CI/CD

follow-UP RECOMMENDATIONS:
📌 No backend infrastructure needed - simplifies deployment
📌 docs/architecture.md should emphasize static generation workflow
📌 Consider Git-based workflow for episode publishing (branch → build → deploy)
📌 RSS feed generation included in build pipeline

MIGRATION NOTES:
Static site approach reduces operational complexity. All performance/accessibility principles
are MORE achievable with static hosting. Setup uses standard static hosting provider.
-->

# PodStream Constitution
<!-- A guiding document for building a modern, accessible podcast platform with web-first design -->

## Core Principles

### I. Web Standards Compliance
Every feature MUST comply with modern web standards: HTML5 semantic markup, CSS3, ES2021+, and WCAG 2.1 AA accessibility guidelines. No features bypass validation; all code is validated against W3C standards or equivalent. This ensures cross-browser compatibility, maintainability, and longevity of the platform.

### II. Performance-First
Loading time, responsiveness, and resource efficiency drive architecture decisions. Target: First Contentful Paint ≤ 2s on 4G, Cumulative Layout Shift ≤ 0.1, Largest Contentful Paint ≤ 4s. Lazy loading, code splitting, and asset optimization are MANDATORY. Every dependency addition requires performance impact analysis. Minification, caching strategies, and CDN delivery are non-negotiable.

### III. Mobile-First Responsive Design
Design starts on mobile (320px minimum), scales up to desktop. MUST work seamlessly on all devices: phones, tablets, desktops. Responsive images, flexible layouts (CSS Grid/Flexbox), and touch-friendly interactions (minimum 48px tap targets) are required. Progressive enhancement ensures core functionality works without JavaScript; Fetch is used for enhancements only.

### IV. Content & Metadata Excellence
Podcast feeds (RSS 2.0 + iTunes extensions), episode metadata, and SEO structures are first-class concerns. Every podcast episode MUST include: complete metadata, high-quality artwork, proper feed generation, and schema.org markup. Transcripts when available, timestamps, and chapter markers improve discoverability and accessibility. Search indexing and feed validation are automatic quality gates.

### V. Accessible Inclusive Experience
WCAG 2.1 Level AA compliance is MANDATORY, not optional. This includes: keyboard navigation, screen reader support, color contrast ≥7:1, aria labels, alt text for all media, closed captions for video content, and readable typography (16px base, 1.5 line height minimum). Accessibility is tested in every PR; no feature ships without accessibility validation.

## Technology Stack & Architecture

**Static Site Generation**: Next.js (static export), Astro, Hugo, or SvelteKit with static pre-rendering. All content built at deploy-time, zero server-side processing. TypeScript required for all code; CSS Modules or Tailwind CSS for styling.

**Content Management**: Podcast metadata stored as YAML/Markdown/JSON in Git repository (version-controlled). RSS feed generated automatically during build process. Episode content, artwork, transcripts managed as static files.

**Frontend Components**: React TypeScript strict mode; Storybook for component documentation and visual testing.

**Testing Framework**: Unit tests (Jest, Vitest), visual regression tests (Percy, Playwright screenshots), accessibility tests (axe-core, Pa11y), static analysis (link validation, RSS feed validation). Test coverage MUST be ≥80% for critical rendering paths.

**Monitoring**: Build-time performance analysis (Lighthouse CI); Real User Monitoring (RUM) for frontend performance; feed validation on each deploy; monitoring for broken links and missing resources.

## Development Workflow & Quality Gates

**Code Review**: All PRs require:
- Minimum one approval (TypeScript + accessibility verification)
- Performance impact assessment (Lighthouse score ≥90 for all generated pages)
- Accessibility audit (axe-core, manual WCAG review)
- Responsive design verification across breakpoints (320px, 768px, 1024px)
- Type safety verification (no `any` types without justification)

**Testing Requirements**:
- New components/features MUST include unit tests (Jest/Vitest)
- Visual regression tests for layout changes (Playwright screenshots)
- Accessibility tests (axe-core) for all new UI
- RSS feed validation on content additions
- Link validation for static site build
- E2E tests for critical user journeys (navigation, podcast playback, subscription)

**Build & Deployment Gates**:
- All tests passing (CI/CD automated)
- Build completes successfully with zero warnings
- Lighthouse score ≥90 for all pages
- RSS feed valid against schema
- No broken links (link checker passes)
- Performance regression <5% (measured via Lighthouse); >5% blocks deployment
- Security scanning complete (dependency audit, no vulnerable packages)

**Documentation**:
- README with setup instructions and static generation workflow
- Component Storybook with examples and usage guidelines
- Accessibility statement and feature documentation
- Build & deployment guide for content contributors

## Governance
<!-- Constitution supersedes all other practices; all feature development aligns with these principles -->

**Constitution Authority**: This constitution supersedes all other internal guidelines. Every feature proposal, architectural decision, and code contribution MUST verify alignment with these five core principles.

**Compliance Verification**: 
- Constitution Check gate: Automated tools verify web standards compliance, performance targets, and accessibility requirements
- Manual review: Each PR author explicitly confirms checklist of applicable principles
- Quarterly audits: Full platform review against constitution (performance benchmarks, accessibility scan, web standards drift)

**Amendment Process**:
- Major/Minor version bumps require change log with justification and stakeholder approval
- Patch amendments (clarification, typos) may be applied directly; snapshot version in release notes
- Breaking changes to principles require 2-week notice period and migration guide for affected features

**Guidance & Tools**: Runtime development decisions are documented in `docs/quickstart.md` and `docs/architecture.md`; use these for day-to-day dev work. Constitution addresses strategy; guidance addresses tactics.

**Version**: 1.0.1 | **Ratified**: 2026-02-09 | **Last Amended**: 2026-02-09
