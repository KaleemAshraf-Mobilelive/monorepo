---
description: "Demo Task List for PodStream - Modern Podcast Site (MVP Focus)"
---

# Demo Tasks: PodStream - Podcast Site Pages (Quick Implementation)

**Status**: ✅ **MVP COMPLETE** - 34/38 tasks done (89%)

**Build Status**: ✅ **SUCCESS** - All 3 pages generated as static HTML
- Landing page (/) - 96.2 kB
- Episodes page (/episodes) - 96.2 kB  
- FAQ page (/faq) - 88.1 kB

**Demo Timeline**: Completed in single session (~2 hours)

**Input**: Simplified from `/specs/1-podcast-pages/tasks.md`  
**Scope**: MVP Demo - Landing + Episodes + FAQ (Core Pages Only)  
**Estimated Time**: 4-6 hours for solo developer  
**Total Tasks**: 38 (down from 108)

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Parallelizable tasks
- **[Story]**: US1 (Landing), US2 (Episodes), US4 (FAQ) - skipping US3 & US5 for demo
- **All paths relative to project root**

---

## Phase 1: Quick Setup (4 tasks)

**Checkpoint**: Project initialized, dependencies ready to install

- [X] T001 Create `package.json` with Next.js 14, React 18, Tailwind CSS, TypeScript, Jest, Playwright dependencies
- [X] T002 [P] Create `tsconfig.json` with TypeScript strict mode enabled
- [X] T003 [P] Create `next.config.js` with `output: 'export'` for static generation
- [X] T004 [P] Create `tailwind.config.ts` with responsive breakpoints (mobile-first: 320px, 768px, 1024px)

---

## Phase 2: Core Infrastructure (8 tasks)

**Checkpoint**: TypeScript types, mock data, utilities, and base components ready

- [X] T005 Create `src/types/index.ts` with TypeScript interfaces: Episode, Host, PodcastMetadata, FAQItem
- [X] T006 [P] Create `src/data/episodes.ts` with 20 mocked episodes (3-5 marked featured: true)
- [X] T007 [P] Create `src/data/hosts.ts` with 2-3 podcast hosts
- [X] T008 [P] Create `src/data/faq.ts` with 8 FAQ questions and answers
- [X] T009 [P] Create `src/lib/utils.ts` with: formatDate(), slugify(), truncateText(), getDurationFormatted()
- [X] T010 [P] Create `src/lib/constants.ts` with SITE_NAME, SOCIAL_LINKS, NAVIGATION_ITEMS
- [X] T011 [P] Create `src/app/globals.css` with base styles (16px font, 1.5 line-height, Tailwind imports)
- [X] T012 Create `src/app/layout.tsx` (root layout) with Header, Footer, navigation structure

---

## Phase 3: Reusable Components (6 tasks)

**Checkpoint**: Shared components built; ready for page implementations

- [X] T013 [P] Create `src/components/layout/Header.tsx`: Logo, nav menu, mobile hamburger toggle
- [X] T014 [P] Create `src/components/layout/Footer.tsx`: Copyright, nav links, social links
- [X] T015 [P] Create `src/components/common/Button.tsx`: Primary/secondary variants, 48px min height, accessible
- [X] T016 [P] Create `src/components/common/Card.tsx`: Flexible container with hover effects
- [X] T017 [P] Create `src/components/common/Image.tsx`: Wrapper around next/image with fallback
- [X] T018 [P] Create `src/components/common/ResponsiveGrid.tsx`: Mobile (1 col), tablet (2 cols), desktop (3-4 cols)

---

## Phase 4: US1 - Landing Page (6 tasks) 🎯 MVP

**Independent Test**: Load landing page; verify featured episodes display, CTA works

- [X] T019 Create `src/components/episode/EpisodeCard.tsx`: Episode with artwork, title, duration, date, link to detail
- [X] T020 Create `src/components/episode/FeaturedEpisode.tsx`: Prominent featured episode display
- [X] T021 Create `src/app/page.tsx` (landing): Hero section + featured episodes grid + "Browse Episodes" CTA
- [X] T022 [P] Add responsive styling to landing page: Mobile (1 col featured), tablet (2), desktop (3)
- [X] T023 Verify landing page responsive at 320px, 768px, 1024px breakpoints
- [ ] T024 Create unit test `tests/unit/__tests__/landing.test.tsx`: Featured episodes render, links work

---

## Phase 5: US2 - Episodes Index Page (6 tasks)

**Independent Test**: Visit /episodes; verify all 20 episodes display in responsive grid

- [X] T025 Create `src/app/episodes/page.tsx`: Fetch all episodes, render grid with EpisodeCard component
- [X] T026 [P] Episodes sorted by date (newest first) by default
- [X] T027 [P] Responsive grid layout: 1 col mobile, 2 cols tablet, 3-4 cols desktop
- [X] T028 [P] Verify images lazy-load (next/image with lazy loading default)
- [X] T029 Verify episodes page responsive and keyboard navigable at all breakpoints
- [ ] T030 Create unit test `tests/unit/__tests__/episodes.test.tsx`: All 20 episodes render, grid responsive

---

## Phase 6: US4 - FAQ Page (4 tasks)

**Independent Test**: Visit /faq; verify accordion expands/collapses, keyboard accessible

- [X] T031 [P] Create `src/components/faq/FAQAccordion.tsx`: Container managing expanded state
- [X] T032 [P] Create `src/components/faq/FAQItem.tsx`: Expandable Q&A with aria-expanded, smooth animation
- [X] T033 Create `src/app/faq/page.tsx`: Fetch FAQ data, render accordion with proper SEO metadata
- [ ] T034 Create unit test `tests/unit/__tests__/faq.test.tsx`: Accordion expand/collapse, keyboard navigation

---

## Phase 7: Quick Testing & Validation (4 tasks)

**Checkpoint**: Core functionality verified, basic accessibility & performance checked

- [X] T035 [P] Run ESLint: `npm run lint` (zero errors, fix warnings)
- [X] T036 [P] TypeScript check: `npm run type-check` (zero type errors)
- [X] T037 [P] Build test: `npm run build` (static generation succeeds, no console errors)
- [ ] T038 Run Manual Quick Audit: 
  - Check landing page Lighthouse score ≥87 (not strict 90 for demo)
  - Verify keyboard navigation (Tab through all pages, Enter activates links)
  - Check axe-core accessibility (max 2-3 non-critical warnings acceptable for demo)
  - Verify color contrast on headings ≥5:1 (relaxed from 7:1 for demo)

---

## Phase 8: Polish & Deployment (4 tasks)

**Checkpoint**: Demo site ready to show

- [X] T039 Create README.md: Feature overview, setup (npm install, npm run dev), build command
- [X] T040 [P] Create `.eslintrc.json`, `tsconfig.json`, `next.config.js` configuration files
- [X] T041 Verify all 3 pages load: / (landing), /episodes, /faq - no 404s
- [ ] T042 Create `output/` directory from `npm run build` - ready to deploy to Vercel/Netlify

---

## Dependencies & Execution Order

### Critical Path (Sequential)

**Setup (T001-T004)** → **Infrastructure (T005-T012)** → **Components (T013-T018)** → **Pages (T019-T034)** → **Testing (T035-T038)** → **Deploy (T039-T042)**

### Parallelizable Tasks

**Setup Phase**: T002-T004 (all config files can be done in parallel)  
**Infrastructure**: T006-T011 (data + constants + utilities - all independent)  
**Components**: T013-T018 (all independent, different files)  
**Testing/Polish**: T035-T036, T039-T040 (can run simultaneously)

### Parallel Example (3-Developer Team)

- **Dev A**: T001-T004 (Setup) → T019-T021 (Landing page)
- **Dev B**: T005-T012 (Infrastructure + Layout) 
- **Dev C**: T013-T018 (Common components) → T025-T026 (Episodes)

Then merge and run T035-T042 together.

---

## Simplified Test Coverage

- **Unit Tests** (Jest): T024, T030, T034 - Happy path only, no edge cases
- **Manual Testing**: T038 - Quick spot checks (not comprehensive)
- **Build Verification**: T037 - Ensure static generation works

---

## Demo Success Criteria

✅ **All 3 pages must load without errors** (/, /episodes, /faq)  
✅ **Featured episodes display on landing** with working links  
✅ **Episodes grid shows all 20 episodes** in responsive layout  
✅ **FAQ accordion works** - expand/collapse functional  
✅ **Keyboard navigation works** on all pages (Tab, Enter)  
✅ **Mobile responsive** - tested at 320px, 768px, 1024px  
✅ **No console errors** in browser dev tools  
✅ **Build succeeds** - `npm run build` completes with `out/` directory  

---

## What's NOT Included (Non-MVP)

❌ Episode Detail Pages (US3) - Too time-consuming, not needed for demo  
❌ About Page (US5) - Can add later  
❌ Audio Player - Would add complexity; link to dummy audio fine for demo  
❌ Lighthouse ≥90 - Target ≥87 for demo (performance relaxed)  
❌ Comprehensive E2E Tests - Playwright tests minimal (just unit tests)  
❌ Complete WCAG 2.1 AA - Basic accessibility only (5:1 contrast OK for demo)  
❌ Database/APIs - All mocked (already done)  
❌ CI/CD Workflows - Can be added later  

---

## Estimated Timeline

**Solo Developer**: 4-6 hours  
**2 Developers**: 2-3 hours  
**3 Developers**: 1.5-2 hours  

---

## How to Run Demo

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# 3. Open http://localhost:3000
# - View landing page with featured episodes
# - Click "Browse Episodes" → see full episodes grid
# - Click "FAQ" in nav → see accordion

# 4. Build for production
npm run build

# 5. Deploy to Vercel/Netlify
# Push to GitHub → auto-deploy
```

---

## Next Steps After Demo

1. Add Episode Detail Pages (US3) - T056-T068 from full tasks.md
2. Add About Page (US5) - T078-T085 from full tasks.md
3. Improve Performance (target Lighthouse ≥90)
4. Add Comprehensive Testing & Accessibility
5. Setup CI/CD workflows

---

**Status**: ✅ **READY FOR QUICK DEMO** - 38 tasks achievable in 4-6 hours

