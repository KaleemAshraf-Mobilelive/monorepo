# Quickstart: Authentication — Sign Up & Login

**Feature**: `001-auth-signup-login` | **Date**: 2026-02-13

## Prerequisites

- **Node.js** 20+ (LTS recommended)
- **npm** 10+ (or pnpm / yarn)
- **Git** (for branch management)

## 1. Setup

```bash
# Checkout the feature branch
git checkout 001-auth-signup-login

# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local
```

## 2. Environment Variables

Create `.env.local` at the project root:

```env
# External API
NEXT_PUBLIC_API_URL=https://api.hellokal.ai

# next-auth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=generate-a-random-secret-here

# Optional: Set to the specific API URL for server-side calls
# (if different from the public one, e.g., internal network)
API_URL=https://api.hellokal.ai
```

Generate `NEXTAUTH_SECRET`:
```bash
npx auth secret
# or
openssl rand -base64 32
```

## 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000/login](http://localhost:3000/login).

## 4. Screens & Routes

| Route | Screen | Notes |
|-------|--------|-------|
| `/login` | Login | Email + password form, "Sign in" button |
| `/signup/step-1` | Your Details | Full name, email, company name, phone |
| `/signup/step-2` | Choose a Password | Password + confirm password |
| `/signup/step-3` | Terms & Conditions | T&C content + "Done" button |
| `/` | Home (post-auth) | Protected — redirects to `/login` if unauthenticated |

## 5. Test Credentials

Use the existing Kal AI API test accounts (if available). Otherwise, complete the sign-up flow to create a new account.

## 6. Key Files

| Purpose | File |
|---------|------|
| Root layout (font, providers) | `src/app/layout.tsx` |
| Auth layout (logo, white bg) | `src/app/(auth)/layout.tsx` |
| Login page | `src/app/(auth)/login/page.tsx` |
| Signup Step 1 page | `src/app/(auth)/signup/step-1/page.tsx` |
| Login form component | `src/features/auth/components/LoginForm.tsx` |
| Signup wizard store | `src/features/auth/hooks/useSignupWizard.ts` |
| Validation schemas | `src/features/auth/schemas/signup.schema.ts` |
| API service | `src/features/auth/services/auth.service.ts` |
| Auth config (next-auth) | `src/auth.ts` |
| Route protection | `src/middleware.ts` |
| Tailwind config | `tailwind.config.ts` |
| Design tokens (CSS) | `src/styles/globals.css` |
| Shared Button component | `src/shared/components/ui/Button.tsx` |
| Shared Input component | `src/shared/components/ui/Input.tsx` |

## 7. Running Tests

```bash
# Unit tests
npm run test

# Unit tests in watch mode
npm run test:watch

# E2E tests (requires dev server running)
npm run test:e2e
```

## 8. Build & Verify

```bash
# Type check
npx tsc --noEmit

# Lint
npm run lint

# Build for production
npm run build
```

## 9. Validation Checklist

After setup, verify:

- [ ] `/login` renders the Login screen matching the Figma wireframe
- [ ] Clicking "Sign Up" navigates to `/signup/step-1`
- [ ] Step 1 form validates on blur (try submitting with empty fields)
- [ ] "Next: Password" advances to `/signup/step-2` with sidebar progress updated
- [ ] "Back" on Step 2 returns to Step 1 with data preserved
- [ ] Password checklist shows real-time feedback as you type
- [ ] Step 3 shows Terms & Conditions content
- [ ] "Done" creates the account (check API response in Network tab)
- [ ] After sign-up, user is redirected to `/`
- [ ] Logging in with the newly created account works
- [ ] Navigating to `/` without auth redirects to `/login`
