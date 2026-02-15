# Tasks: Authentication — Sign Up & Login

**Input**: Design documents from `/specs/001-auth-signup-login/`
**Prerequisites**: plan.md ✅, spec.md ✅, research.md ✅, data-model.md ✅, contracts/ ✅, quickstart.md ✅

**Tests**: Not included — tests were not explicitly requested in the feature specification. Add test tasks in a follow-up if needed.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- All file paths are relative to repository root, under `src/`

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Create the Next.js project, install dependencies, and configure tooling

- [x] T001 Initialize Next.js 14+ project with TypeScript App Router and `src/` directory
- [x] T002 Install dependencies: next-auth@5, react-hook-form, @hookform/resolvers, zod, zustand, clsx, tailwind-merge
- [x] T003 [P] Configure TypeScript path aliases (`@/*`, `@features/*`, `@shared/*`) in tsconfig.json
- [x] T004 [P] Configure ESLint strict mode and Prettier in .eslintrc.json and .prettierrc
- [x] T005 [P] Create environment variable template in .env.example
- [x] T006 Configure Tailwind CSS with Figma design tokens (primary/700, gray scale, Inter font, border-radius) in tailwind.config.ts
- [x] T007 Create global styles with Tailwind directives and CSS custom properties in src/styles/globals.css
- [x] T008 Create root layout with Inter font (`next/font/google`) and html lang attribute in src/app/layout.tsx

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared infrastructure, UI primitives, auth framework, and route structure that ALL user stories depend on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T009 Create className merge utility (clsx + tailwind-merge) in src/shared/lib/cn.ts
- [x] T010 [P] Create environment variable validation (NEXT_PUBLIC_API_URL, NEXTAUTH_SECRET) in src/shared/config/env.ts
- [x] T011 [P] Create shared Button component (primary, secondary/outline variants, disabled state, loading state) in src/shared/components/ui/Button.tsx
- [x] T012 [P] Create shared Input component (label, placeholder, error state, gray-50 bg, gray-300 border) in src/shared/components/ui/Input.tsx
- [x] T013 [P] Create shared FormField wrapper (label + input + error message) in src/shared/components/ui/FormField.tsx
- [x] T014 [P] Create shared PhoneInput component (country-code selector defaulting to +1, digits input) in src/shared/components/ui/PhoneInput.tsx
- [x] T015 [P] Create Kal AI Logo component in src/shared/components/layout/Logo.tsx
- [x] T016 Create API client fetch wrapper (base URL, JSON headers, error handling, timeout) in src/shared/lib/api-client.ts
- [x] T017 [P] Create auth TypeScript types (SignInResponse, SignUpResponse, SignupPayload, SessionUser, ApiError) in src/features/auth/types/auth.types.ts
- [x] T018 [P] Create auth constants (routes, error messages, password policy rules) in src/features/auth/constants/auth.constants.ts
- [x] T019 Create auth service (signIn, signUp, checkEmailAvailability functions) in src/features/auth/services/auth.service.ts
- [x] T020 Configure next-auth v5 with Credentials provider, JWT strategy, and session/jwt callbacks in src/auth.ts
- [x] T021 Create next-auth API route handler (GET + POST exports) in src/app/api/auth/[...nextauth]/route.ts
- [x] T022 Create auth middleware for route protection (protect `(main)`, allow `(auth)`) in src/middleware.ts
- [x] T023 [P] Create auth route group layout (Kal AI logo, centered white card, consistent styling) in src/app/(auth)/layout.tsx
- [x] T024 [P] Create protected main route group with placeholder home page in src/app/(main)/page.tsx

**Checkpoint**: Foundation ready — user story implementation can now begin

---

## Phase 3: User Story 1 — New User Signs Up (Priority: P1) 🎯 MVP

**Goal**: A new user completes the 3-step signup wizard (Your Details → Choose a Password → Terms & Conditions), their account is created, and they land on the home page authenticated.

**Independent Test**: Navigate to `/signup/step-1`, fill all 3 steps with valid data, click "Done", and verify: account created via API, user authenticated via next-auth, redirected to `/`.

### Implementation for User Story 1

- [x] T025 [P] [US1] Create signup Zod validation schemas (unified schema + step1Schema via .pick(), step2Schema via .pick() + confirmPassword refine) in src/features/auth/schemas/signup.schema.ts
- [x] T026 [P] [US1] Create Zustand signup wizard store (step data, completedSteps, currentStep, actions: setStepOneData, setStepTwoData, markStepCompleted, getSignupPayload, reset) in src/features/auth/hooks/useSignupWizard.ts
- [x] T027 [P] [US1] Create SignupProgressSidebar component (3-step vertical indicator with icons, active/completed/pending states) in src/features/auth/components/SignupProgressSidebar.tsx
- [x] T028 [US1] Create signup route group layout that renders SignupProgressSidebar alongside step content in src/app/(auth)/signup/layout.tsx
- [x] T029 [US1] Create SignupStepOne form component (Full name, Email, Company name, Phone with RHF + step1Schema, onSubmit saves to store and navigates to step-2) in src/features/auth/components/SignupStepOne.tsx
- [x] T030 [US1] Create Step 1 page importing SignupStepOne component in src/app/(auth)/signup/step-1/page.tsx
- [x] T031 [US1] Create SignupStepTwo form component (Password, Confirm password with RHF + step2Schema, Back button preserves data) in src/features/auth/components/SignupStepTwo.tsx
- [x] T032 [US1] Create Step 2 page importing SignupStepTwo component in src/app/(auth)/signup/step-2/page.tsx
- [x] T033 [US1] Create SignupStepThree component (scrollable T&C content area, Back and Done buttons, Done calls signup API) in src/features/auth/components/SignupStepThree.tsx
- [x] T034 [US1] Create Step 3 page importing SignupStepThree component in src/app/(auth)/signup/step-3/page.tsx
- [x] T035 [US1] Create signup index page that redirects to step-1 in src/app/(auth)/signup/page.tsx
- [x] T036 [US1] Create useSignupForm hook (assembles payload from Zustand store, calls auth.service.signUp, then signIn for auto-login, handles errors) in src/features/auth/hooks/useSignupForm.ts

**Checkpoint**: User Story 1 complete — new users can sign up through the full 3-step wizard and land on the home page authenticated

---

## Phase 4: User Story 2 — Returning User Logs In (Priority: P1)

**Goal**: A registered user enters their email and password on the Login screen, authenticates via the external API, and is redirected to the home page.

**Independent Test**: Navigate to `/login`, enter valid credentials, click "Sign in", verify: authenticated via next-auth, redirected to `/`. Then try invalid credentials and verify error message.

### Implementation for User Story 2

- [x] T037 [P] [US2] Create login Zod validation schema (email required + format, password required) in src/features/auth/schemas/login.schema.ts
- [x] T038 [P] [US2] Create useLoginForm hook (RHF + loginSchema resolver, onSubmit calls next-auth signIn, handles errors) in src/features/auth/hooks/useLoginForm.ts
- [x] T039 [US2] Create LoginForm component (Email input, Password input, "Forgot password?" link, "Sign in" button, error banner, "Don't have an account?" + "Sign Up" link) in src/features/auth/components/LoginForm.tsx
- [x] T040 [US2] Create login page importing LoginForm component in src/app/(auth)/login/page.tsx

**Checkpoint**: User Stories 1 AND 2 complete — both signup and login work independently

---

## Phase 5: User Story 3 — Sign-Up Validation & Error Handling (Priority: P2)

**Goal**: All user inputs during sign-up are validated inline with clear feedback, preventing progression until errors are corrected. Includes password policy checklist, email uniqueness check, step guards, and network error handling.

**Independent Test**: Attempt signup with: empty fields (verify inline errors), invalid email format, weak password (verify checklist feedback), mismatched passwords, duplicate email. Verify each produces the correct validation message and blocks progression.

### Implementation for User Story 3

- [x] T041 [P] [US3] Create PasswordRequirements checklist component (live green/gray indicators for: 8+ chars, uppercase, lowercase, number, special char) driven by watched password value in src/features/auth/components/PasswordRequirements.tsx
- [x] T042 [US3] Integrate PasswordRequirements into SignupStepTwo (render below password field, wire to RHF watch) in src/features/auth/components/SignupStepTwo.tsx
- [x] T043 [US3] Add email uniqueness check on blur (calls auth.service.checkEmailAvailability, shows inline error if taken) in src/features/auth/components/SignupStepOne.tsx
- [x] T044 [US3] Add step guard logic (check completedSteps from Zustand store, redirect to step-1 if previous steps incomplete) in src/app/(auth)/signup/layout.tsx
- [x] T045 [US3] Add duplicate submission prevention (disable Done button after first click, show loading state) in src/features/auth/components/SignupStepThree.tsx
- [x] T046 [US3] Add network error handling with retry option across signup submission and login in src/features/auth/services/auth.service.ts

**Checkpoint**: All user stories complete — signup with full validation, login, and error handling

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Visual fidelity, performance, and final quality checks

- [x] T047 [P] Visual review: verify all 4 screens match Figma wireframes (layout, spacing, typography, colors) per SC-007
- [x] T048 [P] Performance audit: verify login screen interactive < 1s (SC-003), validation feedback < 300ms (SC-004), < 150KB first-load JS per route
- [x] T049 Add SessionProvider wrapper to root layout for client-side useSession access in src/app/layout.tsx
- [x] T050 Run quickstart.md validation checklist (all 11 items)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Phase 1 completion — **BLOCKS all user stories**
- **User Story 1 (Phase 3)**: Depends on Phase 2 completion — can start once foundation is ready
- **User Story 2 (Phase 4)**: Depends on Phase 2 completion — independent of US1, can run in parallel with Phase 3
- **User Story 3 (Phase 5)**: Depends on Phases 3 and 4 completion — enhances existing signup/login components
- **Polish (Phase 6)**: Depends on all user stories being complete

### User Story Dependencies

- **US1 (Sign Up)**: Depends only on Foundational phase. No dependency on US2.
- **US2 (Login)**: Depends only on Foundational phase. No dependency on US1. **Can run in parallel with US1.**
- **US3 (Validation)**: Depends on US1 and US2 — it modifies components created in those stories.

### Within Each User Story

1. Schemas and stores before components (components import from schemas/stores)
2. Feature components before page files (pages import components)
3. Core implementation before enhancement hooks
4. Commit after each task or logical group

### Parallel Opportunities

**Phase 1**: T003 + T004 + T005 can run together (different config files)

**Phase 2**: T010–T015 can run together (6 independent shared components/utils), T017 + T018 can run together (types + constants), T023 + T024 can run together (different route group layouts)

**Phase 3**: T025 + T026 + T027 can run together (schema, store, sidebar — no interdependency)

**Phase 4**: T037 + T038 can run together (schema + hook — different files)

**Phase 5**: T041 can start independently (new component file)

**Cross-story**: US1 (Phase 3) and US2 (Phase 4) can run in parallel since they share no files

---

## Parallel Execution Examples

### Phase 2 Parallel Batch — Shared UI Components

```
Parallel:
  T011: Create Button component in src/shared/components/ui/Button.tsx
  T012: Create Input component in src/shared/components/ui/Input.tsx
  T013: Create FormField component in src/shared/components/ui/FormField.tsx
  T014: Create PhoneInput component in src/shared/components/ui/PhoneInput.tsx
  T015: Create Logo component in src/shared/components/layout/Logo.tsx
```

### Phase 3 Parallel Batch — US1 Foundation

```
Parallel:
  T025: Create signup schemas in src/features/auth/schemas/signup.schema.ts
  T026: Create Zustand wizard store in src/features/auth/hooks/useSignupWizard.ts
  T027: Create SignupProgressSidebar in src/features/auth/components/SignupProgressSidebar.tsx
```

### Cross-Story Parallel — US1 + US2

```
Developer A (US1):                          Developer B (US2):
  T025-T027 (schemas, store, sidebar)         T037 (login schema)
  T028 (signup layout)                        T038 (useLoginForm hook)
  T029-T030 (StepOne + page)                  T039 (LoginForm component)
  T031-T032 (StepTwo + page)                  T040 (login page)
  T033-T034 (StepThree + page)
  T035-T036 (redirect + submission hook)
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001–T008)
2. Complete Phase 2: Foundational (T009–T024) — **CRITICAL, blocks everything**
3. Complete Phase 3: User Story 1 — Sign Up (T025–T036)
4. **STOP and VALIDATE**: Test signup flow end-to-end independently
5. Deploy/demo if ready — new users can onboard

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. **Add US1 (Sign Up)** → Test independently → Deploy/Demo (**MVP!**)
3. **Add US2 (Login)** → Test independently → Deploy/Demo (returning users can log in)
4. **Add US3 (Validation)** → Test independently → Deploy/Demo (robust error handling)
5. Polish → Visual review + performance audit → Ship
6. Each story adds value without breaking previous stories

### Solo Developer Strategy

Execute in priority order: Phase 1 → Phase 2 → Phase 3 (US1) → Phase 4 (US2) → Phase 5 (US3) → Phase 6 (Polish). Within each phase, leverage [P] markers to batch independent tasks.

---

## Notes

- [P] tasks = different files, no dependencies on incomplete tasks — safe to run in parallel
- [Story] label maps task to its user story for traceability
- All file paths follow the hybrid structure defined in plan.md: `app/` for routes, `features/auth/` for business logic, `shared/` for primitives
- No barrel files — use direct imports with path aliases (`@features/auth/...`, `@shared/...`)
- Commit after each task or logical group
- Stop at any checkpoint to validate the story independently
- The spec does NOT request tests — add test tasks in a follow-up if needed
