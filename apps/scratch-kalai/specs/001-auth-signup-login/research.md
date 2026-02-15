# Research: Authentication — Sign Up & Login

**Feature**: `001-auth-signup-login` | **Date**: 2026-02-13
**Spec**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md)

---

## Topic 1: Next.js App Router Auth Patterns with next-auth

### Decision

Use **next-auth v5 (Auth.js) with the Credentials provider** and **JWT session strategy** (no database adapter). The `authorize` callback in the Credentials provider will forward email/password to the external API (`POST https://api.hellokal.ai/auth/signin`), parse the response, and return a user object. Route protection will use `middleware.ts` (or `proxy.ts` on Next.js 16+) to check for a valid session token and redirect unauthenticated users away from protected routes.

### Rationale

1. **Credentials provider fits the external API pattern.** Auth.js's Credentials provider is designed exactly for this: it receives form values (email, password), lets you run custom `authorize` logic, and returns a user object or `null`. Inside `authorize`, we `fetch` the external `https://api.hellokal.ai/auth/signin` endpoint, validate the response, and return the user payload. No database adapter is needed because the external API owns user persistence.

2. **JWT strategy is optimal when there is no local database.** Auth.js supports two session strategies: JWT and database. The database strategy requires an adapter (Prisma, Drizzle, etc.) and stores sessions server-side. Since Kal AI has no local database — the backend API handles all persistence — JWT is the correct choice. JWTs are stored in an encrypted HTTP-only cookie managed by Auth.js, are stateless, and require zero infrastructure on the Next.js side.

3. **Middleware-based route protection is the canonical pattern.** Auth.js exports an `auth` function that can be used directly as Next.js middleware. The middleware checks for a valid session on every request matching the configured matcher. For protected routes (e.g., the `(main)` route group), unauthenticated users are redirected to `/login`. Auth routes (`/login`, `/signup/*`) remain accessible without a session.

4. **Split config addresses edge/Node.js runtime considerations.** As documented in Auth.js's edge compatibility guide, when a database adapter is used, a "split config" pattern is recommended — one config with the adapter for server components and another without it for middleware. In our case, since we use JWT-only (no adapter), a single config suffices and the middleware can use the full `auth` export directly.

5. **Signup is client-side only — it does not use next-auth.** The multi-step signup wizard collects data across 3 client-side steps and then calls a signup API endpoint directly (not through next-auth). After successful account creation, the app can programmatically call `signIn("credentials", { email, password })` to establish a session via next-auth. This keeps signup concerns separate from session management.

### Setup Summary

- **`auth.ts`** (root): Instantiates `NextAuth` with Credentials provider. The `authorize` function calls the external signin API. JWT and session callbacks enrich the token/session with user data from the API response.
- **`app/api/auth/[...nextauth]/route.ts`**: Exports `GET` and `POST` handlers from `auth.ts`.
- **`middleware.ts`**: Exports `auth as middleware` from `auth.ts`. Uses a matcher config to protect `(main)` routes while excluding `(auth)` routes, static assets, and API routes.
- **Session access**: Server components use `await auth()` from `auth.ts`. Client components use `useSession()` from `next-auth/react` wrapped in a `<SessionProvider>`.

### Alternatives Considered

| Alternative | Why Rejected |
|---|---|
| **Custom JWT implementation (no next-auth)** | Reinvents session management, cookie security, CSRF protection, and token rotation. next-auth handles all of this out of the box. Higher risk of security vulnerabilities. |
| **Database session strategy** | Requires a local database and adapter. The project has no local database — the backend API owns all persistence. Adds unnecessary infrastructure. |
| **next-auth OAuth providers** | The spec explicitly requires email/password auth only. No social/SSO login. OAuth providers are irrelevant for this feature. |
| **Better Auth (Auth.js successor)** | Auth.js docs mention the project is now part of Better Auth, but the migration path is not yet mature for production. next-auth v5 (Auth.js) remains stable and well-documented. Premature to adopt. |
| **Server Actions for auth instead of middleware** | Server Actions can protect individual pages but don't provide a centralized, request-level gate. Middleware runs before rendering, preventing any protected content from loading. More secure and DRY. |

---

## Topic 2: Multi-Step Signup Wizard State Management

### Decision

Use **Zustand with a dedicated `useSignupStore`** to hold wizard state across the 3 signup steps. Form state is collected on Steps 1 and 2, persisted in the Zustand store, and submitted all at once on Step 3 ("Done"). Each step page reads initial values from the store to pre-populate the form, and writes validated values back to the store before advancing.

### Rationale

1. **Zustand survives client-side navigation without serialization overhead.** In the Next.js App Router, navigating between `/signup/step-1` and `/signup/step-2` unmounts the page component but keeps the in-memory JavaScript state alive (the layout is shared). A Zustand store, being a JavaScript module singleton, persists data across these navigations without any serialization, URL encoding, or cookie management.

2. **No data loss on back-navigation.** When a user clicks "Back" on Step 2, the store still contains their Step 1 data. The Step 1 form reads from the store via `defaultValues` and populates all fields. This satisfies FR-009 ("Back button MUST preserve previously entered data").

3. **Clean separation of form state vs. wizard state.** React Hook Form manages per-step form state (validation, dirty tracking, errors). Zustand manages cross-step wizard state (accumulated data, current step, completion flags). Each step's `onSubmit` handler validates via React Hook Form, then writes to the Zustand store and navigates to the next step.

4. **Collect-then-submit pattern.** Steps 1 and 2 only write to the store — no API calls. Step 3 reads the accumulated data from Steps 1 + 2, displays T&C, and on "Done" submits the entire payload to the signup API in a single `POST` request. This matches the spec's flow: "collect on steps 1-2, submit all at once on step 3."

5. **Simple guard against direct URL access.** The store can include a `completedSteps` set. The signup layout (or individual step pages) can check `completedSteps` and redirect to Step 1 if a user tries to jump directly to Step 2 or 3 without completing prior steps. This satisfies the edge case requirement.

### Data Flow

```
Step 1 (RHF validates) → store.setStepOneData(data) → router.push('/signup/step-2')
Step 2 (RHF validates) → store.setStepTwoData(data) → router.push('/signup/step-3')
Step 3 (user clicks Done) → store.getFullPayload() → POST /auth/signup → signIn()
```

### Alternatives Considered

| Alternative | Why Rejected |
|---|---|
| **React Context (via SignupProvider)** | Works well for simple cases, but Context triggers re-renders of all consumers on any state change. With 3 steps and multiple fields, this means unnecessary re-renders. Also, Context requires wrapping in a layout component — if that layout unmounts (e.g., leaving the signup flow), state is lost. Zustand does not have this issue since it's module-scoped. |
| **URL search params** | Data would be visible in the URL and browser history. Passwords (Step 2) must never appear in URLs. Limited to string values, requiring serialization. URL length limits could be a concern with longer form data. |
| **React Hook Form `useForm` with shared context (FormProvider across steps)** | RHF's `FormProvider` must wrap all steps, which means it needs to live in the signup layout. However, each step has different fields and validation schemas. Managing a single `useForm` across 3 steps creates coupling and complicates per-step validation. Using separate `useForm` instances per step + Zustand for cross-step data is cleaner. |
| **Jotai** | Atomic state model is more suitable for fine-grained reactivity across many independent pieces of state. For a wizard with 2-3 cohesive data objects, Zustand's single-store model is simpler and has less boilerplate. Jotai would be over-engineering for this use case. |
| **sessionStorage / localStorage persistence** | Adds complexity for a flow that typically takes < 2 minutes (SC-001). If the user closes the tab, they should start fresh anyway (the spec does not require persistence across browser sessions). In-memory Zustand is sufficient and simpler. |

---

## Topic 3: React Hook Form + Zod Validation Patterns

### Decision

Use **React Hook Form with `@hookform/resolvers/zod`** and a **per-step Zod schema** derived from a single unified schema via `.pick()`. Validate on **blur for individual fields** and on **submit for the full step**. Password policy validation uses a **custom Zod refinement that returns granular feedback** for each requirement (min length, uppercase, lowercase, number, special character).

### Rationale

1. **Per-step schemas from a unified base.** Define one comprehensive `signupSchema` with all fields, then derive per-step schemas:
   - `stepOneSchema = signupSchema.pick({ fullName, email, companyName, phoneNumber })`
   - `stepTwoSchema = signupSchema.pick({ password, confirmPassword })` with a `.refine()` for password match
   - Step 3 has no form fields (just T&C acceptance), so no schema is needed.

   This ensures consistency — field rules are defined once and reused. If the email validation rule changes, it changes everywhere.

2. **Validate on blur for immediate feedback.** React Hook Form's `mode: 'onBlur'` triggers validation when a field loses focus. This gives users immediate feedback without the annoyance of validating while they're still typing. Combined with `reValidateMode: 'onChange'` so that once an error is shown, it clears as soon as the user corrects it. This satisfies SC-004 ("validation feedback within 300ms").

3. **Password policy with real-time checklist feedback.** Rather than a single error message like "Password doesn't meet requirements," use a visual checklist that shows which requirements are met (green check) and which are not (gray/red). Implementation: use RHF's `watch('password')` to get the live value, then run individual regex checks against each policy rule. This is UI-driven feedback, not Zod validation — Zod handles the final gate on submit.

4. **`handleSubmit` gates step advancement.** Users cannot proceed to the next step until `handleSubmit` succeeds. If there are validation errors, RHF focuses the first invalid field (via `shouldFocusError: true`). This satisfies FR-010 ("prevent step advancement until validation passes").

5. **Zod `safeParse` for non-throwing validation.** Using `safeParse` in the Zod resolver means validation errors are returned as structured data rather than thrown exceptions. RHF maps these to field-level error objects automatically via the resolver.

### Validation Strategy by Field

| Field | Validation Rule | Trigger |
|---|---|---|
| Full Name | Required, min 2 chars | On blur |
| Email | Required, valid email format | On blur |
| Company Name | Required | On blur |
| Phone Number | Optional, valid phone format if provided | On blur |
| Password | Required, min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char | On blur + live checklist via `watch` |
| Confirm Password | Required, must match Password | On blur + on Password change |

### Password Policy Feedback Pattern

The password field will display a checklist below it (not inside error messages):

- [ ] At least 8 characters
- [ ] One uppercase letter (A-Z)
- [ ] One lowercase letter (a-z)
- [ ] One number (0-9)
- [ ] One special character (!@#$%^&*)

Each item turns from gray to green as the requirement is met. This is driven by `watch('password')` in a `PasswordRequirements` component, independent of the form's validation state.

### Alternatives Considered

| Alternative | Why Rejected |
|---|---|
| **Single shared form across all steps** | Creates a monolithic form that's harder to manage. Per-step forms with per-step schemas are cleaner, each step is self-contained with its own `useForm` and resolver. |
| **Validate on submit only (`mode: 'onSubmit'`)** | Poor UX — users fill out the entire form, click Next, and then see multiple errors at once. On-blur gives progressive feedback. |
| **Validate on change (`mode: 'onChange'`)** | Too aggressive — shows errors while the user is still typing. On-blur waits until the user signals they're done with a field. `reValidateMode: 'onChange'` handles the re-check case. |
| **Yup instead of Zod** | Zod is TypeScript-first with better type inference. Yup requires separate type definitions. Zod schemas double as TypeScript types via `z.infer<>`, reducing duplication. Zod is also smaller (13KB vs 22KB). |
| **Native HTML validation** | Insufficient for complex rules like password policy checklists, cross-field validation (confirm password), and custom error messages matching the design system. |

---

## Topic 4: Tailwind CSS Design Token Mapping from Figma

### Decision

Map Figma design tokens to **Tailwind CSS v4's `@theme` directive** (or Tailwind v3's `tailwind.config.ts` `theme.extend` if using v3). Define custom color tokens, spacing values, border radii, and shadows directly in the Tailwind configuration. Use **CSS custom properties (variables) for semantic tokens** (e.g., `--color-primary`) that reference the Tailwind theme values. Use **`next/font/google` for Inter font** with automatic self-hosting.

### Rationale

1. **Tailwind `@theme` (v4) or `theme.extend` (v3) is the canonical approach.** Tailwind is designed to be configured with design tokens. Defining custom colors like `primary-700: '#1A56DB'` in the theme creates utility classes like `bg-primary-700`, `text-primary-700`, etc. This gives the entire team a shared vocabulary that matches the Figma token names.

2. **CSS custom properties for semantic layering.** Define semantic tokens as CSS variables that reference the concrete values:
   ```css
   :root {
     --color-primary: var(--color-primary-700);
     --color-input-border: var(--color-gray-300);
     --color-input-bg: var(--color-gray-50);
   }
   ```
   This allows theme switching in the future (dark mode, client branding) without changing component code.

3. **Direct Tailwind config values for the initial build.** For this feature, CSS custom properties are an optional enhancement. The primary approach is to add the Figma tokens directly to the Tailwind theme so they produce utility classes. Components use classes like `bg-primary-700 text-gray-900 border-gray-300` matching exactly what the Figma tokens specify.

4. **`next/font/google` for Inter font.** Next.js's `next/font` automatically self-hosts Google Fonts, eliminating external network requests and preventing layout shift with automatic `font-display: swap` and size-adjust. Import `Inter` from `next/font/google` in the root layout and apply it via `className` to the `<html>` element.

5. **No separate design token build pipeline.** Tools like Style Dictionary or Tokens Studio can convert Figma tokens to multiple formats. For this project's scope (4 screens, one theme), that's over-engineering. Manually mapping ~15 tokens to `tailwind.config.ts` is faster and more maintainable.

### Token Mapping

```typescript
// tailwind.config.ts (v3 approach)
theme: {
  extend: {
    colors: {
      primary: {
        700: '#1A56DB',
      },
      gray: {
        50: '#F9FAFB',
        200: '#E5E7EB',
        300: '#D1D5DB',
        500: '#6B7280',
        700: '#374151',
        800: '#1F2A37',
        900: '#111928',
      },
      social: {
        twitter: '#1DA1F2',
      },
    },
    borderRadius: {
      lg: '8px',
      xl: '12px',
    },
    fontFamily: {
      sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
    },
  },
},
```

```css
/* Tailwind v4 approach (app.css) */
@import "tailwindcss";
@theme {
  --color-primary-700: #1A56DB;
  --color-social-twitter: #1DA1F2;
  --font-sans: var(--font-inter), system-ui, sans-serif;
  --radius-lg: 8px;
  --radius-xl: 12px;
}
```

### Inter Font Setup

```typescript
// app/layout.tsx
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
```

The `variable: '--font-inter'` option creates a CSS custom property that Tailwind's `font-sans` references. The `display: 'swap'` ensures text is visible while the font loads.

### Alternatives Considered

| Alternative | Why Rejected |
|---|---|
| **Style Dictionary / Tokens Studio pipeline** | Adds a build step and dependency for transforming tokens. With ~15 tokens and a single theme, manual mapping is faster and eliminates the abstraction layer. Consider adopting if the design system grows to 50+ tokens or needs multi-platform output. |
| **CSS custom properties only (no Tailwind theme)** | Loses the utility class API. Developers would need to write `style={{ color: 'var(--color-primary-700)' }}` or use `[color:var(--color-primary-700)]` arbitrary values everywhere. Tailwind utilities are more ergonomic and consistent. |
| **Hardcoded hex values in components** | Impossible to maintain. If the brand color changes, every component would need updating. Tokens centralize the values. |
| **Google Fonts CDN `<link>` tag** | External network request, GDPR concerns (EU data transfer to Google), potential layout shift. `next/font` self-hosts and eliminates all of these issues. |
| **Local font files** | Requires manually downloading and managing font files. `next/font/google` handles this automatically with better DX and guaranteed optimization. |

---

## Topic 5: Hybrid Project Structure (Feature-Based + Layer-Based)

### Decision

Use a **hybrid structure** with:
- **`app/`** for route definitions only (thin pages that compose feature components)
- **`features/`** for feature-specific business logic and UI components (layer-based inside: `components/`, `hooks/`, `schemas/`, `services/`, `types/`)
- **`shared/`** for cross-feature utilities, UI primitives, and configuration
- **Path aliases** via `tsconfig.json` (`@/` for `src/`, `@features/` for `features/`, `@shared/` for `shared/`)
- **Direct imports** (no barrel files) to preserve tree-shaking and avoid circular dependency issues

### Rationale

1. **Route definitions must live in `app/` — that's Next.js convention.** The App Router requires `page.tsx`, `layout.tsx`, `loading.tsx`, etc. to be inside the `app/` directory. But these files should be thin wrappers that import and compose components from `features/`. This keeps route configuration and business logic separate.

2. **Feature-based organization scales.** Grouping all auth-related code under `features/auth/` means a developer working on auth knows exactly where everything lives. As the project grows (e.g., `features/properties/`, `features/inspections/`), each feature is self-contained and doesn't pollute others.

3. **Layer-based organization inside features provides predictability.** Within `features/auth/`, the sub-folders (`components/`, `hooks/`, `schemas/`, `services/`, `types/`) follow a consistent convention. New developers know that form schemas are always in `schemas/`, API calls are in `services/`, etc. This is the "screaming architecture" pattern applied at the feature level.

4. **Route Groups `(auth)` and `(main)` separate layout concerns.** The `(auth)` route group gets a layout with the Kal AI logo, centered card, white background — the public-facing auth UI. The `(main)` route group gets the dashboard layout with navigation, sidebar, etc. These never share a layout, so route groups keep them cleanly separated without affecting URL paths.

5. **Path aliases keep imports clean.** Instead of `../../../shared/components/ui/Button`, use `@shared/components/ui/Button` or `@/shared/components/ui/Button`. Configured once in `tsconfig.json`:
   ```json
   {
     "compilerOptions": {
       "paths": {
         "@/*": ["./src/*"],
         "@features/*": ["./src/features/*"],
         "@shared/*": ["./src/shared/*"]
       }
     }
   }
   ```

6. **No barrel files.** Barrel files (`index.ts` that re-exports everything) look clean but cause problems: they defeat tree-shaking (bundlers must evaluate the entire barrel), create circular dependency risks, and make IDE auto-imports less precise. Direct imports like `import { Button } from '@shared/components/ui/Button'` are explicit and tree-shake correctly.

### Boundary Rules

| From | Can Import From | Cannot Import From |
|---|---|---|
| `app/` pages | `features/*`, `shared/*` | Other `app/` pages directly |
| `features/auth/` | `shared/*` | Other `features/*` (features are independent) |
| `shared/` | External packages only | `features/*`, `app/` (shared is dependency-free) |

This ensures a unidirectional dependency graph: `app/ → features/ → shared/`.

### Alternatives Considered

| Alternative | Why Rejected |
|---|---|
| **Pure feature-based (routes inside features)** | Next.js App Router requires pages in `app/`. Attempting to colocate routes inside `features/` would require routing workarounds or symlinks. Against the framework's conventions. |
| **Pure layer-based (`components/`, `hooks/`, `services/` at root)** | Doesn't scale. When you have 10 features, the `components/` folder has 50+ files with no grouping. Finding "the signup form component" requires searching across the flat list. |
| **Colocation (everything in `app/` route folders)** | Works for small apps, but `app/(auth)/signup/step-1/` would contain `page.tsx`, `SignupStepOne.tsx`, `useSignupForm.ts`, `signup.schema.ts`, etc. — mixing routing concerns with business logic. Feature extraction becomes difficult as the app grows. |
| **Barrel files for clean imports** | `import { LoginForm, SignupStepOne } from '@features/auth'` looks clean but imports everything from the auth feature, defeating code splitting. Direct imports are more explicit and performant. |
| **`src/` directory with flat structure** | No organizational principle. Files would pile up at the root of `src/` without clear ownership or boundaries. |

---

## Cross-Cutting Findings

### Dependency Compatibility Matrix

| Package | Version | Purpose | App Router Compatible |
|---|---|---|---|
| `next-auth` | `5.x (beta)` | Session management, Credentials provider | Yes (official support) |
| `react-hook-form` | `7.x` | Form state management | Yes (client components) |
| `@hookform/resolvers` | `3.x` | Zod integration for RHF | Yes |
| `zod` | `3.x` | Schema validation & type inference | Yes |
| `zustand` | `5.x` | Cross-step wizard state | Yes (client-side only) |
| `tailwindcss` | `3.4+ or 4.x` | Utility-first CSS | Yes (official support) |
| `clsx` + `tailwind-merge` | Latest | Conditional className merging | Yes |

### Risk Assessment

| Risk | Impact | Mitigation |
|---|---|---|
| next-auth v5 is still in beta | Medium — API surface could change | Pin to a specific beta version. The Credentials provider API has been stable across recent betas. Monitor release notes. |
| External API (`api.hellokal.ai`) availability | High — blocks login/signup testing | Create a mock API service for development. Use MSW (Mock Service Worker) for tests. |
| Zustand store reset on hard refresh | Low — signup takes < 2 minutes | Acceptable. If user hard-refreshes mid-signup, they restart from Step 1. This is standard wizard behavior. |
| Tailwind v3 vs v4 decision | Low — both work | Start with Tailwind v3 (stable, well-documented). Migrate to v4 later if needed. The token mapping translates 1:1 between `tailwind.config.ts` and `@theme`. |
