---
description: "Task list for PodStream - Modern Podcast Site Pages (1-podcast-pages)"
---

# Tasks: PodStream - Modern Podcast Site Pages

**Input**: Design documents from `/specs/1-podcast-pages/`  
**Spec**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md) | **Research**: [research.md](./research.md)  
**Status**: Ready for implementation

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4, US5)
- **Principles**: Tasks verify compliance with PodStream Constitution v1.0.1:
  - ✅ **Web Standards**: HTML5 semantic markup, TypeScript strict mode, ESLint compliance
  - ✅ **Performance**: Lighthouse ≥90, Core Web Vitals (FCP ≤2s, CLS ≤0.1, LCP ≤4s)
  - ✅ **Responsive**: Tested at 320px (mobile), 768px (tablet), 1024px (desktop)
  - ✅ **Accessibility**: axe-core audit pass, WCAG 2.1 AA, keyboard navigation
  - ✅ **Content/Metadata**: Structured episode data, schema.org markup, social sharing

## Path Conventions

- **TypeScript/React**: `src/` (root directory for all source code)
- **Pages**: `src/app/[route]/page.tsx`
- **Components**: `src/components/[feature]/ComponentName.tsx`
- **Data**: `src/data/[type].ts`
- **Tests**: `tests/unit/` (Jest) and `tests/e2e/` (Playwright)
- **Config**: Root level (package.json, next.config.js, tsconfig.json, etc.)

---

## Phase 1: Setup (Shared Infrastructure & Project Initialization)

**Purpose**: Initialize Next.js project structure, install dependencies, configure build pipeline

- [ ] T001 Create Next.js 14+ project with TypeScript and App Router using `create-next-app@latest` with defaults
- [ ] T002 [P] Install core dependencies: Tailwind CSS 3.x, TypeScript, @types/react, @types/node in package.json
- [ ] T003 [P] Configure ESLint with Next.js + TypeScript strict rules; add `.eslintrc.json` at project root
- [ ] T004 [P] Configure TypeScript strict mode: `tsconfig.json` with strict: true, noImplicitAny, exactOptionalPropertyTypes
- [ ] T005 [P] Initialize Jest testing framework with `@testing-library/react` and Jest configuration file
- [ ] T006 [P] Initialize Playwright for E2E testing with `@playwright/test` and playwright.config.ts
- [ ] T007 [P] Configure GitHub Actions CI/CD: `.github/workflows/build.yml`, `test.yml`, `a11y.yml`, `performance.yml`
- [ ] T008 Create project structure: `/public`, `/src/app`, `/src/components`, `/src/data`, `/src/lib`, `/src/types`, `/tests` directories
- [ ] T009 [P] Create base `src/types/index.ts` with TypeScript interfaces: Episode, Host, PodcastMetadata, FAQItem (will be populated in Phase 2)
- [ ] T010 [P] Create base `src/lib/constants.ts` with app-wide constants: SITE_NAME, SITE_URL, SOCIAL_LINKS
- [ ] T011 [P] Create `tailwind.config.ts` with: mobile-first breakpoints (sm, md, lg), typography scale (16px base), color palette with 7:1+ contrast
- [ ] T012 Create `next.config.js` with: output: 'export' for static generation, image optimization, compression settings
- [ ] T013 Create `src/app/globals.css` with Tailwind directives (@tailwind) and base styles: 16px font, 1.5 line-height, semantic HTML styling
- [ ] T014 [P] Create `.gitignore` with Next.js defaults: node_modules, .next, .env.local, dist, build artifacts
- [ ] T015 [P] Initialize git repository and create initial commit with project scaffolding
- [ ] T016 Create `README.md` with: Feature overview, setup instructions (npm install, npm run dev), build command (npm run build), test commands

**Checkpoint**: Foundation complete - Next.js project initialized, dependencies installed, CI/CD configured, ready for foundational infrastructure

---

## Phase 2: Foundational (Core Infrastructure & Shared Components)

**Purpose**: Build reusable infrastructure and components used by all pages

### 2.1 Data Models & Mock Data (Foundational)

- [ ] T017 [P] Create `src/types/index.ts` with complete TypeScript interfaces:
  - Episode: { id, title, description, artwork_url, audio_url, duration_seconds, publish_date, transcript?, show_notes?, featured }
  - Host: { id, name, bio, photo_url, social_links }
  - PodcastMetadata: { title, description, mission_statement, artwork_url, hosts[], social_links[] }
  - FAQItem: { id, question, answer, category }
  
- [ ] T018 Create `src/data/episodes.ts` with 20 mocked podcast episodes as TypeScript constants, each with:
  - 3-5 episodes marked as featured: true
  - Realistic metadata: 45-90 minute durations, dates spanning 6 months
  - Artwork URLs pointing to `/images/episodes/episode-NNN.jpg`
  - Audio URLs pointing to CDN or `/audio/episodes/episode-NNN.mp3` (placeholder)
  - Descriptions ranging 200-500 characters
  - Export: `export const episodes: Episode[] = [...]`

- [ ] T019 [P] Create `src/data/hosts.ts` with podcast hosts (2-3 hosts) including names, bios, photos, social links
- [ ] T020 [P] Create `src/data/podcast-meta.ts` with podcast title, description, mission statement, artwork URL
- [ ] T021 [P] Create `src/data/faq.ts` with 8-10 FAQ questions & answers covering: technical, subscription, podcast topics
- [ ] T022 Create `src/lib/utils.ts` with utility functions:
  - `formatDate(date)` - format publish dates consistently
  - `slugify(title)` - generate URL-safe episode slugs
  - `truncateText(text, length)` - truncate description excerpts
  - `getDurationFormatted(seconds)` - format duration as "45 min" or "1h 15m"

### 2.2 Layout & Navigation (Foundational)

- [ ] T023 Create `src/app/layout.tsx` (root layout) with:
  - `<html lang="en">` semantic markup
  - `<Head>` with metadata (title, viewport, charset)
  - Navigation header component (pending T024)
  - Footer component (pending T028)
  - Global provider setup (if needed for state)
  - Proper font loading via next/font

- [ ] T024 [P] Create `src/components/layout/Header.tsx` with:
  - Site logo/title clickable to home
  - Navigation menu: Home, Episodes, FAQ, About (links to /episodes, /faq, /about)
  - Mobile hamburger toggle (visible at <md breakpoint)
  - Keyboard accessible: Tab through all links, Enter to activate
  - WCAG 2.1 AA: semantic nav landmark, proper link focus rings
  - Responsive: Hidden on mobile (hamburger shows), visible on desktop

- [ ] T025 [P] Create `src/components/layout/Navigation.tsx` (mobile nav component) with:
  - Slide-out or modal menu for mobile devices
  - Links: Home, Episodes, FAQ, About
  - Close button with clear visual state
  - Keyboard accessible: Escape to close, Tab to navigate
  - Fixed positioning, z-index layering

- [ ] T026 [P] Create `src/components/layout/Footer.tsx` with:
  - Copyright notice, links (Home, Episodes, FAQ, About)
  - Social media links with icons (if available)
  - Semantic footer landmark
  - Responsive: Stacked on mobile, multi-column on desktop
  - Link targets at least 48px tall (touch-friendly)

- [ ] T027 [P] Create `src/components/layout/Breadcrumb.tsx` with:
  - Display breadcrumb navigation on detail pages (e.g., "Home > Episodes > Episode Title")
  - Links to each level clickable
  - Current page not linked (semantic)
  - Hidden from screen readers if already in page title (role="navigation", aria-label)

### 2.3 Common Reusable Components (Foundational)

- [ ] T028 [P] Create `src/components/common/Button.tsx` with:
  - Variants: primary (filled), secondary (outlined), ghost (text-only)
  - Sizes: sm, md, lg
  - States: default, hover, active, disabled, focus (visible ring)
  - At least 48px tall (for touch targets on mobile)
  - Keyboard accessible: Spacebar/Enter to click
  - Proper semantic button or link element

- [ ] T029 [P] Create `src/components/common/Card.tsx` with:
  - Flexible container for content (episode cards, info boxes)
  - Responsive padding: responsive via Tailwind
  - Rounded corners (border-radius), subtle shadows
  - Hover state (lift effect, shadow increase)
  - Semantic article or div landmark as appropriate

- [ ] T030 [P] Create `src/components/common/Image.tsx` as wrapper around next/image with:
  - Always include empty fallback for failed image loads
  - Proper alt text propagation
  - Responsive sizing via width/height props
  - Lazy loading by default (loading="lazy" implicit in next/image)
  - Priority prop for above-the-fold images (e.g., featured episodes)

- [ ] T031 [P] Create `src/components/common/ResponsiveGrid.tsx` with:
  - Mobile-first grid: grid-cols-1 by default
  - Tablet breakpoint (md): grid-cols-2
  - Desktop breakpoint (lg): grid-cols-3 or grid-cols-4
  - Gap and padding configurable via props
  - Pass-through className for custom styling

### 2.4 SEO & Metadata (Foundational)

- [ ] T032 [P] Create `src/components/SEO.tsx` with:
  - Export generateMetadata function pattern
  - OpenGraph tags: og:title, og:description, og:image, og:url, og:type
  - Twitter Card tags: twitter:card, twitter:title, twitter:description, twitter:image
  - Canonical URL for each page
  - Generate SEO props for pages to use

- [ ] T033 [P] Create `src/lib/seo.ts` with helper functions:
  - `buildMetadata()` - construct metadata objects for pages
  - `buildOpenGraphTags()` - format OG tags
  - `buildJsonLd()` - generate schema.org JSON-LD markup
  - `buildCanonicalUrl()` - generate absolute URLs

### 2.5 Testing Infrastructure (Foundational)

- [ ] T034 [P] Create `tests/setup.ts` with Jest test setup:
  - Configure testing-library (render, screen utilities)
  - Mock next/image component
  - Mock next/router (if needed for navigation tests)

- [ ] T035 [P] Create `tests/fixtures/mock-data.ts` with:
  - Mock Episode objects for unit tests
  - Mock Host objects
  - Mock FAQ items
  - Utility functions to generate variations (different durations, dates, etc.)

**Checkpoint**: Foundational infrastructure complete - data models, mock data, reusable components, SEO setup, testing infrastructure all in place. Ready to begin user story implementation in parallel.

---

## Phase 3: User Story 1 - Landing Page with Featured Episodes (Priority: P1) 🎯 MVP

**Goal**: Create an attractive landing page displaying 3-5 featured episodes that immediately communicates podcast value. Users can browse all episodes via CTA button.

**Independent Test**: Load landing page; verify featured episodes display with proper styling, artwork loads, "Browse All Episodes" CTA is clickable.

### 3.1 Landing Page Setup (US1)

- [ ] T036 Create `src/app/page.tsx` (landing page route /) with:
  - Hero section with podcast title, tagline, artwork
  - Featured episodes section below hero
  - "Browse All Episodes" CTA button
  - Fetch episodes data from `src/data/episodes.ts`
  - Filter episodes where featured: true (3-5 episodes)
  - Pass episodes to FeaturedEpisode component
  - Implement metadata export for SEO (title, description, OG tags)

### 3.2 Featured Episodes Components (US1)

- [ ] T037 [P] Create `src/components/episode/FeaturedEpisode.tsx` with:
  - Display single featured episode in hero/prominent style
  - Show artwork, title, description excerpt (first 150 chars)
  - "Play Episode" button (links to episode detail page or opens player)
  - Responsive: Full width on mobile, half-width on tablet, 1/3 width on desktop with grid
  - Hover effect: Subtle shadow/scale increase
  - Accessible: Semantic article tag, proper heading hierarchy

- [ ] T038 [P] Create `src/components/episode/EpisodeCard.tsx` (reusable for featured & index pages) with:
  - Display episode: artwork, title, duration, publish date, excerpt
  - Clickable to detail page via dynamic link `/episodes/[slug]`
  - Hover state: Shadow lift, slight scale
  - Keyboard accessible: Tab to card, Enter/Space to navigate
  - Responsive: Scales appropriately at each breakpoint
  - Alt text on images, proper semantic markup

### 3.3 Landing Page Styling & Responsive (US1)

- [ ] T039 [P] Create `src/app/page.module.css` or Tailwind classes in page.tsx for:
  - Hero section: Full viewport height, background image or gradient, centered text
  - Featured episodes grid: Responsive grid (1 col mobile, 2-3 cols desktop)
  - "Browse All Episodes" CTA: Center-aligned, prominent button styling
  - Spacing/padding: Consistent margins, proper whitespace

- [ ] T040 Verify landing page responsive at breakpoints:
  - Test at 320px (mobile): Featured episodes stack 1 column, text readable, button clickable (≥48px)
  - Test at 768px (tablet): 2 columns for featured episodes
  - Test at 1024px (desktop): 3 columns for featured episodes
  - Verify no horizontal scrolling at any breakpoint
  - Verify Cumulative Layout Shift ≤0.1 (use Lighthouse audit)

### 3.4 Landing Page Performance & Accessibility (US1)

- [ ] T041 [P] Add `priority` prop to above-the-fold images in FeaturedEpisode (next/image priority=true)
- [ ] T042 [P] Configure image optimization: WebP/AVIF formats, responsive srcset, lazy loading for below-fold content
- [ ] T043 [P] Verify landing page accessibility:
  - Run axe-core audit: target zero critical violations
  - Keyboard navigate entire page: Tab through links, buttons; Escape closes any modals; focus visible everywhere
  - Test with screen reader: Headings announced, links have proper labels, alt text on images read aloud
  - Color contrast: All text ≥7:1 (use WebAIM contrast checker)
  - Verify semantic HTML: <header>, <nav>, <main>, <section>, <article> used correctly

- [ ] T044 Create unit test `tests/unit/__tests__/landing-page.test.tsx` with:
  - Render landing page component
  - Assert featured episodes display (query by test ID or heading)
  - Assert artwork, title, description visible for each episode
  - Assert "Browse All Episodes" CTA present and clickable
  - Assert featured episodes sorted/filtered correctly

- [ ] T045 Create E2E test `tests/e2e/landing.spec.ts` with Playwright:
  - Navigate to home page (`/`)
  - Verify featured episodes section displays 3-5 episodes
  - Click on featured episode → verify navigation to detail page works
  - Click "Browse All Episodes" → verify navigation to `/episodes` page works
  - Test on mobile (320px), tablet, desktop viewports
  - Verify Lighthouse score ≥90, Core Web Vitals in green

**Checkpoint**: Landing Page (US1) complete and testable independently. Users can see featured content and navigate to episodes.

---

## Phase 4: User Story 2 - Episodes Index Page (Priority: P1)

**Goal**: Create episodes browsing page displaying all 20 mocked episodes in responsive grid. Users can click to view episode details.

**Independent Test**: Visit `/episodes`; verify all 20 episodes display correctly sorted (newest first), responsive grid layout works at all breakpoints.

### 4.1 Episodes Index Page Setup (US2)

- [ ] T046 Create `src/app/episodes/page.tsx` with:
  - Fetch all episodes from `src/data/episodes.ts`
  - Sort by publish_date descending (newest first)
  - Pass episodes array to responsive grid component
  - Render EpisodeCard component for each episode
  - Implement metadata export for SEO (page title, description, OG tags)
  - Page title: "Episodes" or "All Episodes" in semantic <h1>

### 4.2 Episodes Grid & Styling (US2)

- [ ] T047 [P] Use `ResponsiveGrid.tsx` component for episodes layout:
  - Mobile: 1 column (100% width)
  - Tablet (md breakpoint): 2 columns
  - Desktop (lg breakpoint): 3-4 columns
  - Consistent gap between cards (1 rem or 16px)
  - Padding/margins around grid

- [ ] T048 [P] Verify episodes index responsive at breakpoints:
  - 320px (mobile): 1 column, cards full width, text readable
  - 768px (tablet): 2 columns, proper spacing
  - 1024px (desktop): 3-4 columns, balanced layout
  - No horizontal scrolling
  - Verify CLS ≤0.1 (no jumping on load)

### 4.3 Episodes Keyboard Navigation & Accessibility (US2)

- [ ] T049 [P] Verify keyboard accessibility on episodes grid:
  - Tab through all 20 episode cards
  - Focus ring visible on each card
  - Enter/Space follows card link to detail page
  - Screen reader announces each episode: title, duration, date
  - No keyboard traps

- [ ] T050 [P] Verify visual accessibility:
  - Run axe-core audit on episodes page
  - Color contrast on all text ≥7:1
  - All images have alt text
  - Proper heading hierarchy (h1 for page title, h2 for episode titles if in card)
  - Semantic list structure if applicable

### 4.4 Episode Performance (US2)

- [ ] T051 [P] Configure image lazy-loading for episodes grid:
  - Images below viewport load only when scrolling near them
  - Prevents excessive image fetching on page load
  - Use next/image (lazy-loading default)

- [ ] T052 Verify episodes page performance:
  - Build and run `npm run build` → measure static output
  - Lighthouse audit: FCP ≤2s, CLS ≤0.1, LCP ≤4s, score ≥90
  - Page size: Target <500KB uncompressed (including all 20 episode images)

### 4.5 Episodes Data Integrity (US2)

- [ ] T053 [P] Validate all 20 episodes have required fields:
  - id, title, description, artwork_url, audio_url, duration_seconds, publish_date
  - No missing or undefined values
  - Dates are valid and in descending order (newest first)
  - IDs are unique

### 4.6 Testing Episodes Index (US2)

- [ ] T054 Create unit test `tests/unit/__tests__/episodes-index.test.tsx`:
  - Render episodes page
  - Assert all 20 episodes render
  - Assert episodes sorted by date (newest first)
  - Assert each episode card shows: artwork, title, duration, date
  - Assert links to detail pages are correct

- [ ] T055 Create E2E test `tests/e2e/episodes.spec.ts`:
  - Navigate to `/episodes`
  - Verify all 20 episodes display
  - Click on random episode card → verify detail page loads
  - Test grid layout at 320px, 768px, 1024px
  - Verify Lighthouse metrics in green
  - Test keyboard navigation (Tab through cards, Enter activates)

**Checkpoint**: Episodes Index (US2) complete. Users can browse all 20 episodes, responsive on all devices.

---

## Phase 5: User Story 3 - Episode Detail Page (Priority: P2)

**Goal**: Create episode detail pages showing full metadata: title, artwork, description, transcript (if available), duration, date, show notes, and audio player.

**Independent Test**: Click on any episode from landing/index page; verify detail page loads with all metadata displayed and audio player functions.

### 5.1 Episode Dynamic Routes (US3)

- [ ] T056 Create `src/app/episodes/[slug]/page.tsx` with:
  - Accept dynamic `[slug]` param (URL: `/episodes/episode-1-title-slug`)
  - Fetch episode from `src/data/episodes.ts` by matching slug
  - 404 handling: If episode not found, return not-found.tsx
  - Export generateStaticParams() function to pre-generate static pages for all 20 episodes at build time
  - Pass episode data to detail component(s)
  - Implement metadata export for SEO per episode (title, description, OG image = episode artwork, url)

- [ ] T057 Create `src/app/episodes/[slug]/not-found.tsx` with:
  - Display 404 error message: "Episode not found"
  - Link back to /episodes
  - Proper HTTP status code 404

### 5.2 Episode Detail Components (US3)

- [ ] T058 [P] Create `src/components/episode/EpisodeDetail.tsx` with:
  - Display full episode content:
    - Artwork prominently at top (full width on mobile, 50% width on desktop)
    - Title, publish date, duration, host
    - Full description (all text, not truncated)
    - Show notes (mocked content, e.g., 3-5 bullet points)
    - Transcript (if available in episode data, show expandable section)
  - Responsive flexbox/grid layout: Stack vertically on mobile, side-by-side on desktop
  - Proper semantic HTML: article, section, headings

- [ ] T059 [P] Create `src/components/episode/EpisodePlayer.tsx` with:
  - HTML5 <audio> element with controls attribute:
    - src={episode.audio_url}
    - type="audio/mpeg"
  - Fallback text: "Your browser does not support audio playback"
  - Accessible: Keyboard controls (Spacebar to play/pause, arrow keys to seek)
  - Display duration, current time (if browser supports)
  - Responsive: Full width on mobile, constrained width on desktop, at least 48px tall

- [ ] T060 [P] Create breadcrumb navigation for detail pages:
  - Breadcrumb.tsx or inline in detail page: "Home > Episodes > Episode Title"
  - "Home" links to `/`
  - "Episodes" links to `/episodes`
  - "Episode Title" non-linked (current page)

### 5.3 Episode Detail Styling & Responsive (US3)

- [ ] T061 [P] Create `src/app/episodes/[slug]/page.module.css` or Tailwind classes for:
  - Hero section with artwork and title overlay (if design calls for it)
  - Content sections: Description, show notes, transcript
  - Proper padding/margins for readability
  - Line spacing ≥1.5 for all text

- [ ] T062 Verify episode detail page responsive:
  - 320px: Artwork full width, content stacks below, player full width
  - 768px: Artwork 50% width, content beside, layout adjusted
  - 1024px: Optimized multi-column layout if applicable
  - Audio player always visible, at least 48px tall
  - All text readable (font size, line spacing, contrast)

### 5.4 Episode SEO & Metadata (US3)

- [ ] T063 [P] Implement episode-specific SEO:
  - Page title: "{Episode Title} - PodStream"
  - Meta description: Episode description (first 160 chars)
  - OpenGraph image: Episode artwork URL
  - OpenGraph type: "article"
  - Current URL in canonical tag

### 5.5 Episode Navigation (US3)

- [ ] T064 [P] Add previous/next episode navigation:
  - Display links to previous/next episode (if available)
  - Link text: "← Previous Episode" / "Next Episode →"
  - First episode: No previous link
  - Last episode: No next link
  - Clickable, keyboard accessible

### 5.6 Episode Accessibility (US3)

- [ ] T065 [P] Verify episode detail accessibility:
  - Run axe-core audit: zero critical violations
  - Keyboard navigate: Tab through all interactive elements, audio player controls, links
  - Screen reader: Announces episode title, description, play button, all controls
  - Color contrast: All text ≥7:1
  - All images have alt text (artwork alt = episode title)

### 5.7 Episode Testing (US3)

- [ ] T066 Create unit test `tests/unit/__tests__/episode-detail.test.tsx`:
  - Render episode detail page with a sample episode
  - Assert episode title displays
  - Assert artwork, description, show notes visible
  - Assert audio player element present with src attribute
  - Assert metadata (date, duration) displayed

- [ ] T067 Create E2E test `tests/e2e/episodes-detail.spec.ts`:
  - Navigate to a sample episode detail page (e.g., `/episodes/episode-001-title`)
  - Verify episode title, artwork, description load
  - Verify audio player displays and play button clickable
  - Click play → verify audio controls appear (if browser supports)
  - Test keyboard control: Spacebar to play/pause
  - Click "Previous/Next" links → verify navigation works
  - Test at 320px, 768px, 1024px viewports
  - Verify Lighthouse score ≥90

- [ ] T068 [P] Create E2E test for 404 handling:
  - Navigate to invalid episode URL (e.g., `/episodes/episode-invalid`)
  - Verify 404 page displays
  - Verify "Back to Episodes" link works

**Checkpoint**: Episode Detail Pages (US3) complete for all 20 episodes. Users can view full episode info and play audio. All pages statically pre-generated at build time.

---

## Phase 6: User Story 4 - FAQ Page (Priority: P3)

**Goal**: Create FAQ page with expandable accordion displaying 8+ Q&A items. Users can click questions to reveal answers.

**Independent Test**: Visit `/faq`; verify 8+ questions display, accordion expand/collapse works, content is readable and accessible.

### 6.1 FAQ Page Setup (US4)

- [ ] T069 Create `src/app/faq/page.tsx` with:
  - Fetch FAQ data from `src/data/faq.ts`
  - Render page title: "Frequently Asked Questions" or similar
  - Pass FAQ array to FAQAccordion component
  - Implement metadata export for SEO
  - Semantic page structure: main, h1, nav landmarks

### 6.2 FAQ Accordion Components (US4)

- [ ] T070 [P] Create `src/components/faq/FAQAccordion.tsx` (container) with:
  - Render array of FAQItem components
  - Manage accordion state: which item(s) are expanded (single expand or multi-expand)
  - Pass isExpanded state and toggle handler to each FAQItem

- [ ] T071 [P] Create `src/components/faq/FAQItem.tsx` (accordion item) with:
  - Question as clickable header (button or div with role="button")
  - Answer text hidden by default, revealed on expand
  - Smooth expand/collapse animation (CSS transition)
  - Open/close icon (caret, +/-, etc.)
  - Keyboard accessible: Enter/Space to toggle expand
  - Focus management: Focus stays on button when toggled
  - Screen reader announces expanded/collapsed state via aria-expanded

### 6.3 FAQ Layout & Styling (US4)

- [ ] T072 [P] Style FAQ accordion with Tailwind/CSS:
  - Question header: Full width clickable area, padding 1 rem, background subtle color
  - Hover state: Background color changes, slight lift effect
  - Active/expanded state: Icon rotates (caret ↓ becomes ↑)
  - Answer section: Padding, text readable (font size ≥16px, line spacing ≥1.5)
  - Smooth collapse/expand transition (max-height or opacity)
  - Responsive: Single column on all breakpoints (full width)

- [ ] T073 [P] Verify FAQ page responsive:
  - 320px, 768px, 1024px: All questions readable, clickable buttons ≥48px tall
  - Verify answer text wraps properly on mobile
  - No horizontal scrolling
  - CLS ≤0.1 during expand/collapse

### 6.4 FAQ Functionality (US4)

- [ ] T074 [P] Verify accordion behavior:
  - Click question → answer expands smoothly
  - Click again → answer collapses smoothly
  - Multiple expansions: Decide if multiple can be open simultaneously (typical: only one open at a time)
  - First load: All questions collapsed by default

### 6.5 FAQ Accessibility (US4)

- [ ] T075 [P] Verify FAQ accessibility:
  - Run axe-core audit: zero critical violations
  - Keyboard navigate: Tab to each question, Space/Enter to expand
  - aria-expanded attribute updates correctly (expanded: boolean)
  - Screen reader announces: Question text, expanded/collapsed state, answer when revealed
  - Focus always visible on buttons
  - Proper heading hierarchy: h1 for page title, questions as buttons (not h2)

### 6.6 FAQ Testing (US4)

- [ ] T076 Create unit test `tests/unit/__tests__/faq.test.tsx`:
  - Render FAQAccordion with mock FAQ data
  - Assert all questions render
  - Click question → assert answer becomes visible
  - Click again → assert answer hides
  - Assert aria-expanded attribute changes

- [ ] T077 Create E2E test `tests/e2e/faq.spec.ts`:
  - Navigate to `/faq`
  - Verify all FAQ questions display
  - Click first question → verify answer expands (no layout shift)
  - Click to collapse → verify answer hides
  - Test keyboard navigation: Tab through questions, Space to toggle first one
  - Verify Lighthouse score ≥90

**Checkpoint**: FAQ Page (US4) complete. Users can access help content via accessible accordion interface.

---

## Phase 7: User Story 5 - About Page (Priority: P3)

**Goal**: Create About page with podcast mission, description, host bios (with photos), and social media links.

**Independent Test**: Visit `/about`; verify mission statement, host bios, photos, and social links display correctly and are accessible.

### 7.1 About Page Setup (US5)

- [ ] T078 Create `src/app/about/page.tsx` with:
  - Fetch podcast metadata from `src/data/podcast-meta.ts`
  - Fetch hosts from `src/data/hosts.ts`
  - Render:
    - Podcast title and mission statement (prominent)
    - Full podcast description
    - Host bios section with host cards (2-3 hosts)
    - Social media links
  - Implement metadata export for SEO

### 7.2 About Page Components (US5)

- [ ] T079 [P] Create `src/components/about/HostBio.tsx` with:
  - Display single host:
    - Photo (next/image with aspect-ratio maintained)
    - Name (heading)
    - Bio text (readable typography)
    - Social links (if available for individual host)
  - Responsive: Full width on mobile, 50% width on tablet, 33% on desktop (in grid)
  - Semantic article tag for each host

- [ ] T080 [P] Create `src/components/about/SocialLinks.tsx` with:
  - Render array of social links (Twitter, LinkedIn, Instagram, etc.)
  - Display platform icons (if available) or text labels
  - Links open in new tab (target="_blank")
  - Proper rel="noopener noreferrer" for security
  - Keyboard accessible: Tab through links, Enter opens
  - Focus visible on all links

### 7.3 About Layout & Responsive (US5)

- [ ] T081 [P] Style About page sections:
  - Hero/banner section with podcast title, tagline, artwork
  - Mission statement section (large, readable text, centered)
  - Description section (flowing text, proper margins)
  - Hosts section: Grid layout (1 col mobile, 2 col tablet, 3 col desktop)
  - Social links section: Centered or inline, at least 48px tall on touch
  - Proper spacing between sections (margins, padding)

- [ ] T082 Verify About page responsive:
  - 320px: All content stacks vertically, photos full width within container
  - 768px: Hosts in 2 columns
  - 1024px: Hosts in 3 columns
  - All text readable: font size, contrast, line spacing
  - Social icons/links easily clickable on touch (≥48px)

### 7.4 About Accessibility (US5)

- [ ] T083 [P] Verify About page accessibility:
  - Run axe-core audit: zero critical violations
  - Keyboard navigate: Tab through all links, focus always visible
  - Screen reader: Announces podcast title, mission, host names, bios, social platform names
  - All images have alt text: Host photos alt = "{Host Name}, {Title or role}"
  - Podcast artwork alt = "PodStream - Modern Podcast"
  - Color contrast: All text ≥7:1
  - Links have descriptive text (not "Click here")
  - External links labeled or indicated (aria-label or visual indicator)

### 7.5 About Testing (US5)

- [ ] T084 Create unit test `tests/unit/__tests__/about.test.tsx`:
  - Render About page
  - Assert podcast title, mission statement visible
  - Assert all hosts render with names, bios
  - Assert social links present
  - Assert images have alt text

- [ ] T085 Create E2E test `tests/e2e/about.spec.ts`:
  - Navigate to `/about`
  - Verify podcast mission and description load
  - Verify all host bios display with images
  - Click social link → verify opens in new tab to correct site
  - Test keyboard navigation: Tab through all interactive elements
  - Test at 320px, 768px, 1024px viewports
  - Verify Lighthouse score ≥90

**Checkpoint**: About Page (US5) complete. Users can learn about podcast and hosts, access social links.

---

## Phase 8: Cross-Cutting Concerns & Polish

**Purpose**: Final integration, performance optimization, accessibility comprehensive testing, documentation

### 8.1 Build & Static Generation (Cross-Cutting)

- [ ] T086 Verify Next.js static export configuration:
  - Run `npm run build`
  - Verify output/: Contains static HTML files for all pages and episodes
  - No .next/server/ directory (fully static)
  - File structure: index.html, episodes/index.html, episodes/[slug]/index.html, faq/index.html, about/index.html

- [ ] T087 [P] Test production build locally:
  - `npm run build` completes without errors
  - `npm start` or static server serves built files
  - All pages load correctly from static files
  - Links between pages work
  - No console errors

- [ ] T088 [P] Verify episode static params generation:
  - All 20 episodes pre-generate static pages at build time
  - No on-demand generation (SSG, not ISR)
  - Build time: Target <2 minutes for full site

### 8.2 Global Accessibility Audit (Cross-Cutting)

- [ ] T089 Run comprehensive axe-core scan on all pages:
  - Landing page: /
  - Episodes index: /episodes
  - Sample episodes detail: /episodes/episode-001, /episodes/episode-010, /episodes/episode-020 (first, middle, last)
  - FAQ page: /faq
  - About page: /about
  - All: Zero critical violations, fix all warnings
  - Generate accessibility report

- [ ] T090 [P] Manual WCAG 2.1 AA validation:
  - Test with NVDA (Windows) or JAWS for screen reader compatibility
  - Test with VoiceOver (macOS) or TalkBack (Android mobile)
  - Verify keyboard-only navigation on each page (no mouse)
  - Test color contrast (WebAIM contrast checker for all text)
  - Verify focus indicators visible on all interactive elements

- [ ] T091 [P] Test with different browsers:
  - Chrome (latest)
  - Firefox (latest)
  - Safari (latest)
  - Edge (latest)
  - Mobile browsers: iOS Safari, Chrome Mobile, Firefox Mobile (if applicable)
  - Verify all features work, no console errors

### 8.3 Global Performance Testing (Cross-Cutting)

- [ ] T092 Run Lighthouse CI on all page variations:
  - Landing page: FCP ≤1.5s, CLS ≤0.05, LCP ≤2s, score ≥92
  - Episodes index: FCP ≤1.2s, CLS ≤0.05, LCP ≤2s, score ≥92
  - Episode detail (sample): FCP ≤1s, CLS ≤0.05, LCP ≤1.5s, score ≥93
  - FAQ page: FCP ≤0.9s, CLS ≤0.05, LCP ≤1.2s, score ≥94
  - About page: FCP ≤1s, CLS ≤0.05, LCP ≤1.5s, score ≥93
  - All pages: Best Practices score ≥90, SEO score ≥90

- [ ] T093 [P] Verify bundle size and asset optimization:
  - Lighthouse audit: Report bundle size
  - CSS: Target <100KB (gzipped) for full site
  - JS: Target <200KB (gzipped) for full site
  - Images: Total ~2-5MB (uncompressed, will be smaller with CDN+compression)
  - Run with `npm run build` and check `.next/static/` size

- [ ] T094 [P] Test page load on simulated slow connections:
  - Chrome DevTools: Throttle to "Slow 4G"
  - Load each page type, verify:
    - Content readable within 2 seconds (FCP)
    - No significant layout shifts while loading
    - Images lazy-load as you scroll

### 8.4 SEO & Social Sharing (Cross-Cutting)

- [ ] T095 [P] Verify SEO meta tags on all pages:
  - Title tags present and descriptive (<60 chars)
  - Meta descriptions present (<155 chars)
  - Canonical URLs present on all pages
  - JSON-LD schema markup present (PodcastSeries on landing, PodcastEpisode on detail pages)
  - OpenGraph tags: og:title, og:description, og:image, og:url on all pages
  - Valid: Check with Facebook Debugger, Twitter Card Validator

- [ ] T096 [P] Test social media preview sharing:
  - Twitter: Open Twitter card validator, paste episode detail page → verify title, description, image preview
  - Facebook: Use Lighthouse OG preview tool → verify preview image, title, description
  - LinkedIn: Verify preview on share (if applicable)

### 8.5 Content Validation (Cross-Cutting)

- [ ] T097 [P] Validate all mock data:
  - 20 episodes: All have required fields (id, title, description, etc.)
  - 3-5 featured episodes correctly marked
  - Hosts: Complete bios, photos
  - Podcast metadata: Title, mission, description complete
  - FAQ: 8+ questions with substantive answers
  - Dates: All valid (no future dates for published content)
  - URLs: All valid (no 404 links)

- [ ] T098 [P] Verify no external dependencies in data:
  - No external API calls during build or runtime
  - All audio URLs point to mocked/placeholder locations
  - All images in public/ directory or absolute CDN URLs

### 8.6 Testing Suite Completion (Cross-Cutting)

- [ ] T099 [P] Run all unit tests:
  - `npm test` → All tests pass
  - Coverage: ≥80% for critical paths (data utilities, components)
  - No failing or skipped tests

- [ ] T100 Run all E2E tests:
  - `npm run test:e2e` → All Playwright tests pass
  - Tests cover: All 5 pages, user journeys, keyboard navigation, accessibility
  - No console errors or warnings during test runs

- [ ] T101 [P] Set up CI/CD validation (GitHub Actions):
  - `.github/workflows/build.yml`: Build succeeds without errors/warnings
  - `.github/workflows/test.yml`: All unit + E2E tests pass
  - `.github/workflows/a11y.yml`: axe-core audit passes (zero critical violations)
  - `.github/workflows/performance.yml`: Lighthouse scores within targets on each page type
  - All workflows trigger on push to main/develop branches

### 8.7 Documentation & Deployment Prep (Cross-Cutting)

- [ ] T102 [P] Update README.md with:
  - Feature overview: 5 pages, 20 episodes, static site, responsive, accessible
  - Technology stack: Next.js 14, React 18, Tailwind CSS, TypeScript
  - Setup instructions: `npm install`, `npm run dev`
  - Build & deployment: `npm run build`, deployment to Vercel/Netlify
  - Testing: `npm test`, `npm run test:e2e`
  - Contributing guidelines: Link to PodStream Constitution

- [ ] T103 [P] Create CONTRIBUTING.md linking to:
  - PodStream Constitution v1.0.1 principles
  - Accessibility requirements
  - Performance targets
  - Code review checklist: ESLint pass, tests pass, Lighthouse ≥90, axe-core zero violations

- [ ] T104 [P] Create deployment guide:
  - Vercel: Push to GitHub → auto-deploy (recommended, native Next.js support)
  - Netlify: Build command `npm run build`, publish directory `out/`
  - AWS S3 + CloudFront: Upload `out/` contents to S3, set CloudFront distribution

- [ ] T105 Create quickstart.md with step-by-step developer setup:
  - Clone repo
  - `npm install`
  - `npm run dev` → opens http://localhost:3000
  - Edit episode data in `src/data/episodes.ts`
  - Run tests: `npm test`, `npm run test:e2e`
  - Deploy: Push to main → auto-deploy to production

### 8.8 Final Validation & Sign-Off (Cross-Cutting)

- [ ] T106 Comprehensive final checklist:
  - [ ] All 5 user stories implemented and tested
  - [ ] All 0 critical violations (axe-core + manual WCAG 2.1 AA)
  - [ ] All pages Lighthouse ≥90
  - [ ] All pages responsive 320px-1400px
  - [ ] All 20 episodes display correctly
  - [ ] No external API calls
  - [ ] No database dependencies
  - [ ] No console errors/warnings
  - [ ] All links working (internal + external)
  - [ ] All images loading
  - [ ] Audio player functioning on sample pages
  - [ ] FAQ accordion working
  - [ ] SEO tags present and valid
  - [ ] Constitution v1.0.1 requirements met (all 5 principles)

- [ ] T107 [P] Generate final performance report:
  - Lighthouse CI results for all page types
  - Bundle size breakdown
  - Performance metrics (FCP, LCP, CLS per page)
  - Accessibility audit summary
  - Browser compatibility matrix

- [ ] T108 Deploy to production (Vercel or Netlify):
  - Verify production deployment successful
  - Test all pages on production URL
  - Verify SSL certificate valid
  - Monitor uptime/errors first 24 hours

**Checkpoint**: Polish phase complete. All pages fully tested, performance optimized, accessibility validated, ready for production launch.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No prerequisites - start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-7)**: All depend on Foundational completion
  - US1 & US2 (P1): Can run in parallel after Foundational - no wait needed
  - US3 (P2): Can start after US1/US2 (not blocked, but uses same components)
  - US4 & US5 (P3): Can start after Foundational - independent of US1/US2/US3
- **Polish (Phase 8)**: Depends on all user stories complete

### User Story Dependencies

- **US1 (Landing)**: Independent after Foundational; doesn't depend on US2/US3/US4/US5
- **US2 (Episodes Index)**: Independent after Foundational; doesn't depend on US1/US3/US4/US5
- **US3 (Episode Detail)**: Ideally after US1 or US2 (uses same EpisodeCard component, but could be independent)
- **US4 (FAQ)**: Independent after Foundational; doesn't depend on US1/US2/US3/US5
- **US5 (About)**: Independent after Foundational; doesn't depend on US1/US2/US3/US4

### Within Each User Story

- Tests → Models → Components → Pages → Integration verification
- Example for US1: Write tests (T044-T045) → Build components (T037-T038) → Create page (T036) → Verify responsive (T040) → Verify accessibility (T043)

### Parallel Opportunities

#### Setup Phase (T001-T016)
- T002-T007, T010-T015 can run in parallel (different files, no dependencies): Configuration, dependencies, CI/CD setup
- All Setup tasks marked [P] should be launched together

#### Foundational Phase (T017-T035)
- T019-T021, T023, T024-T027, T028-T031, T032-T033, T034-T035 can run in parallel
- Data creation (T018, T019, T020, T021) can be parallel
- Component creation (T024-T031) can be parallel (different components, isolated)
- Testing setup (T034, T035) can be parallel

#### User Story Phases
- **Within US1/US2**: T037-T038, T046, T047-T048 can run in parallel (different components)
- **All US stories (P1/P2/P3)**: Once Foundational complete, US1, US2, US4, US5 can ALL run in parallel by different team members
  - Dev A: US1 (Landing)
  - Dev B: US2 (Episodes Index)
  - Dev C: US4 (FAQ) + US5 (About)
  - Dev D: US3 (Episode Detail)

#### Polish Phase (T086-T108)
- T087-T088, T089-T091, T092-T094, T095-T097, T099-T101 can run somewhat in parallel during final testing

### Example Parallel Execution (Team of 4 developers)

**Week 1 - Setup + Foundational (Sequential)**
1. Dev Team: Complete Phase 1 Setup (1-2 days)
2. Dev Team: Complete Phase 2 Foundational (2-3 days)

**Week 2-3 - User Stories (Parallel)**
- Dev A: US1 (Landing Page) - 2-3 days
- Dev B: US2 (Episodes Index) - 2-3 days
- Dev C: US4 (FAQ) + US5 (About) - 2-3 days (smaller stories)
- Dev D: US3 (Episode Detail) - 3-4 days (largest story, 20 static pages)

**Week 4 - Polish & Testing (Sequential)**
- Dev Team: Accessibility audit + performance + testing (2-3 days)
- Dev Team: Final validation + deployment (1 day)

---

## Parallel Example: User Story 1 (Landing Page)

```
# Day 1: Build components
- T037 Create FeaturedEpisode component ✓
- T038 Create EpisodeCard component (if not using for index) ✓
- T044 Write unit tests ✓

# Day 2: Create page & style
- T036 Create landing page route ✓
- T039 Add CSS/Tailwind styling ✓

# Day 3: Test & validate
- T040 Verify responsive ✓
- T041-T043 Performance + accessibility ✓
- T045 Write E2E tests ✓

# All at once (can run in parallel):
- T037, T038 (component creation - different files)
- T041 (image optimization - config task)
- T044 (unit tests - different file + isolated)
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

**Day 1-3**: Complete Phase 1 Setup + Phase 2 Foundational  
**Day 4-5**: Complete US1 (Landing Page)  
**Stop and VALIDATE**: Test landing page independently  
**Result**: Users see podcast with featured episodes; full working MVP  

### Incremental Delivery (Add User Stories)

**Weeks 1-2**: Setup + Foundation + US1 → **MVP deployable**  
**Week 3**: Add US2 → **All episodes browsable**  
**Week 4**: Add US3 → **Episodes playable with details**  
**Week 5**: Add US4 + US5 → **Help + branding complete**  

Each story adds value independently; each deployable without breaking previous stories.

### Parallel Team Strategy (4-5 developers)

**Week 1**: Team completes Setup + Foundational together  
**Weeks 2-3**: 
- Dev 1: US1 (Landing)
- Dev 2: US2 (Episodes)
- Dev 3: US3 (Episode detail)
- Dev 4: US4 + US5 (FAQ + About)

All stories complete in parallel, integrate + test together in Week 4.

---

## Notes

- [P] = Parallelizable (different files, no blocking dependencies)
- [Story] = Maps task to specific user story (US1, US2, etc.)
- Each task has exact file paths for clarity and automation
- Tests are marked as optional in spec; included here as best practice (TDD recommended)
- Constitution principles embedded in each phase/task (web standards, performance, accessibility, responsiveness)
- All static pages pre-generated at build time (no ISR, no runtime rendering)
- Zero database, zero APIs, zero external dependencies (fully mocked, embedded data)

---

**Specification Status**: ✅ **READY FOR IMPLEMENTATION**

All 108 tasks defined, organized by user story, with clear dependencies and parallel opportunities identified. Ready to assign to developers and begin.

**Next**: 
- Assign tasks to team members
- Track progress via GitHub Projects or issue tracking
- Run CI/CD on each PR
- Merge to main when all tasks for a story complete
- Deploy to production when all stories + polish complete

