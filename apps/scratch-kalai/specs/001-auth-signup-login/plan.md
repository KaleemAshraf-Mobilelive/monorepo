# Implementation Plan: Authentication — Sign Up & Login

**Branch**: `001-auth-signup-login` | **Date**: 2026-02-13 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-auth-signup-login/spec.md`

## Summary

Build a Next.js 14+ (App Router) authentication feature with 4 screens — Login, Sign-Up Step 1 (Your Details), Step 2 (Choose a Password), Step 3 (Terms & Conditions) — using a hybrid project structure (feature-based at top-level, layer-based inside each feature). Login integrates with the existing `https://api.hellokal.ai/auth/signin` API. The UI follows a Figma-derived design system with Inter font family, Tailwind CSS for styling, and Zod + React Hook Form for validation.

## Technical Context

**Language/Version**: TypeScript 5.x, Node.js 20+
**Primary Dependencies**: Next.js 14+ (App Router), React 18, Tailwind CSS 3.4+, React Hook Form, Zod, next-auth (Credentials provider)
**Storage**: N/A (backend API handles persistence; client uses cookies/JWT for session)
**Testing**: Jest + React Testing Library (unit), Playwright (E2E)
**Target Platform**: Desktop web (modern browsers — Chrome, Firefox, Safari, Edge latest 2 versions)
**Project Type**: Web application (frontend only — backend is the existing Kal AI API)
**Performance Goals**: Login screen interactive < 1s, validation feedback < 300ms (per SC-003, SC-004)
**Constraints**: < 200ms p95 for API calls from client to `api.hellokal.ai`, < 150 KB first-load JS per route
**Scale/Scope**: 4 screens, 1 external API integration, single auth flow for all roles

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Evidence |
|-----------|--------|----------|
| **I. Code Quality First** | ✅ PASS | TypeScript strict mode, ESLint + Prettier, Zod schemas enforce single-responsibility validation, cyclomatic complexity enforced via ESLint rule |
| **II. User Experience Consistency** | ✅ PASS | Single Figma design system with documented tokens (Inter, primary/700 #1A56DB, gray scale), consistent form/error patterns across all 4 screens, WCAG 2.1 AA via semantic HTML + aria attributes, shared UI components |
| **III. Performance Requirements** | ✅ PASS | Next.js App Router with Server Components for layout, client components only for interactive forms, route-level code splitting, < 1s target for login screen render |
| **Quality Gate 1 — Static Analysis** | ✅ PASS | ESLint strict + TypeScript strict + Prettier auto-format configured |
| **Quality Gate 2 — Accessibility** | ✅ PASS | Semantic form elements, labels, aria-invalid for errors, keyboard navigation, focus management between wizard steps |
| **Dev Standard — Dependencies** | ✅ PASS | All selected dependencies are actively maintained, MIT-licensed, widely adopted |
| **Dev Standard — Configuration** | ✅ PASS | API URL externalized to environment variable `NEXT_PUBLIC_API_URL` / `API_URL` |

**Gate result**: PASS — no violations. Proceeding to Phase 0.

## Project Structure

### Documentation (this feature)

```text
specs/001-auth-signup-login/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
│   └── auth-api.md      # API contract documentation
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
src/
├── app/                              # Next.js App Router
│   ├── layout.tsx                    # Root layout (Inter font, global providers)
│   ├── (auth)/                       # Auth route group (no layout nesting with main app)
│   │   ├── layout.tsx                # Auth-specific layout (Kal AI logo, white bg)
│   │   ├── login/
│   │   │   └── page.tsx              # Login screen
│   │   └── signup/
│   │       ├── layout.tsx            # Signup layout (sidebar progress indicator)
│   │       ├── page.tsx              # Redirects to step-1
│   │       ├── step-1/
│   │       │   └── page.tsx          # Step 1: Your Details
│   │       ├── step-2/
│   │       │   └── page.tsx          # Step 2: Choose a Password
│   │       └── step-3/
│   │           └── page.tsx          # Step 3: Terms & Conditions
│   └── (main)/                       # Main app route group (post-auth)
│       └── page.tsx                  # Home/dashboard page
│
├── features/
│   └── auth/                         # Auth feature module
│       ├── components/               # UI components (presentation layer)
│       │   ├── LoginForm.tsx
│       │   ├── SignupStepOne.tsx
│       │   ├── SignupStepTwo.tsx
│       │   ├── SignupStepThree.tsx
│       │   └── SignupProgressSidebar.tsx
│       ├── hooks/                    # Custom hooks (logic layer)
│       │   ├── useLoginForm.ts
│       │   ├── useSignupWizard.ts
│       │   └── useSignupForm.ts
│       ├── schemas/                  # Zod validation schemas
│       │   ├── login.schema.ts
│       │   └── signup.schema.ts
│       ├── services/                 # API integration layer
│       │   └── auth.service.ts
│       ├── types/                    # TypeScript types
│       │   └── auth.types.ts
│       └── constants/                # Feature constants
│           └── auth.constants.ts
│
├── shared/                           # Cross-feature shared code
│   ├── components/                   # Shared UI components
│   │   ├── ui/                       # Primitives (Button, Input, etc.)
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── PhoneInput.tsx
│   │   │   └── FormField.tsx
│   │   └── layout/                   # Layout components
│   │       └── Logo.tsx
│   ├── lib/                          # Utilities
│   │   ├── api-client.ts             # Fetch wrapper with error handling
│   │   └── cn.ts                     # className merge utility (clsx + twMerge)
│   └── config/                       # App configuration
│       └── env.ts                    # Environment variable validation
│
├── styles/
│   └── globals.css                   # Tailwind directives + CSS custom properties
│
└── middleware.ts                     # Auth route protection

tests/
├── unit/
│   ├── schemas/
│   │   ├── login.schema.test.ts
│   │   └── signup.schema.test.ts
│   └── components/
│       ├── LoginForm.test.tsx
│       └── SignupStepOne.test.tsx
├── integration/
│   └── auth.service.test.ts
└── e2e/
    ├── login.spec.ts
    └── signup.spec.ts
```

**Structure Decision**: Hybrid structure — feature-based at top-level (`features/auth/`) with layer-based organization inside (`components/`, `hooks/`, `schemas/`, `services/`, `types/`). Next.js App Router route group `(auth)` handles URL routing, while `features/auth/` holds all business logic and UI components. Shared primitives in `shared/` are reusable across future features.

## Design System (from Figma)

### Color Tokens

| Token | Hex | Usage |
|-------|-----|-------|
| `primary/700` | `#1A56DB` | Primary buttons ("Sign in", "Next: Password", "Done") |
| `gray/900` | `#111928` | Form labels, headings |
| `gray/800` | `#1F2A37` | Secondary button text ("Sign Up" outline) |
| `gray/700` | `#374151` | Body text ("Don't have an account?") |
| `gray/500` | `#6B7280` | Placeholder text |
| `gray/300` | `#D1D5DB` | Input borders |
| `gray/200` | `#E5E7EB` | Secondary button borders |
| `gray/50` | `#F9FAFB` | Input backgrounds |
| `white` | `#FFFFFF` | Page background, card background |
| `social/twitter` | `#1DA1F2` | Link text ("Forgot password?") |

### Typography Tokens

| Token | Font | Weight | Size | Line Height |
|-------|------|--------|------|-------------|
| `text-2xl/semibold` | Inter | 600 | 24px | 1.5 |
| `Display sm/Semibold` | Inter (display) | 600 | display-sm | display-sm |
| `Text md/Semibold` | Inter (body) | 600 | text-md | text-md |
| `Text md/Regular` | Inter (body) | 400 | text-md | text-md |
| `text-sm/semibold` | Inter | 600 | 14px | 1.5 |
| `text-sm/medium` | Inter | 500 | 14px | 1.5 |
| `text-sm/regular` | Inter | 400 | 14px | 1.5 |

### Spacing & Radius Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `rounded-lg` | 8px | Input border-radius, button border-radius |
| Card radius | 12px | Login card container |
| Spacing 0 | 0px | — |
| Spacing 2 | 8px | Gap between label and input, button icon gap |
| Spacing 2.5 | 10px | Button vertical padding |
| Spacing 4 | 16px | Input horizontal padding |
| Spacing 5 | 20px | Button horizontal padding |

### Shadow Tokens

| Token | Value |
|-------|-------|
| `shadow-xs-skeuomorphic` | `0 1px 2px rgba(shadow-xs), inset 0 -2px 0 rgba(skeumorphic-inner), inset 0 0 0 1px rgba(skeumorphic-inner-border)` |

### Component Icons (from Figma)

| Icon | Node ID | Usage |
|------|---------|-------|
| `user-01` | 15:371 | Step 1 progress indicator icon |
| `passcode` | 15:237 | Step 2 progress indicator icon |

## Complexity Tracking

> No Constitution Check violations — this section is empty.
