# Data Model: Authentication — Sign Up & Login

**Feature**: `001-auth-signup-login` | **Date**: 2026-02-13

## Entities

### User

Represents a registered individual on the Kal AI platform.

| Field | Type | Required | Constraints | Notes |
|-------|------|----------|-------------|-------|
| `id` | string (UUID) | Yes | System-generated | Primary identifier |
| `fullName` | string | Yes | Min 2 characters | Display name |
| `email` | string | Yes | Valid email, unique | Login credential, case-insensitive |
| `companyName` | string | Yes | Non-empty | Business affiliation |
| `phoneNumber` | string | No | E.164 format if provided | Includes country code (e.g., +1) |
| `password` | string | Yes | Min 8 chars, 1 upper, 1 lower, 1 digit, 1 special | Stored hashed (server-side) |
| `accountStatus` | enum | Yes | `active`, `pending`, `suspended` | Set to `active` on creation |
| `createdAt` | datetime | Yes | ISO 8601 | System-generated |

**Notes**:
- Password is collected on the client but never stored locally. It is sent to the API and hashed server-side.
- Email uniqueness is enforced by the backend API (FR-011).
- The client only works with `email`, `fullName`, `companyName`, `phoneNumber` after login (from the session/JWT).

### TermsAcceptance

Records that a user accepted the Terms & Conditions during sign-up.

| Field | Type | Required | Constraints | Notes |
|-------|------|----------|-------------|-------|
| `userId` | string (UUID) | Yes | References User.id | — |
| `termsVersion` | string | Yes | Semantic version | Version of T&C accepted |
| `acceptedAt` | datetime | Yes | ISO 8601 | Timestamp of acceptance |

**Notes**:
- Captured when user clicks "Done" on Step 3.
- Terms version is sent with the signup payload so the server records which version was accepted.

## Client-Side State Models

These are TypeScript types used in the Next.js application (not database models).

### SignupWizardState (Zustand Store)

```typescript
interface SignupWizardState {
  // Step 1 data
  fullName: string;
  email: string;
  companyName: string;
  phoneCountryCode: string; // e.g., "+1"
  phoneNumber: string;      // e.g., "1234567890"

  // Step 2 data
  password: string;
  confirmPassword: string;

  // Wizard metadata
  completedSteps: Set<1 | 2 | 3>;
  currentStep: 1 | 2 | 3;

  // Actions
  setStepOneData: (data: StepOneData) => void;
  setStepTwoData: (data: StepTwoData) => void;
  markStepCompleted: (step: 1 | 2 | 3) => void;
  getSignupPayload: () => SignupPayload;
  reset: () => void;
}
```

### Session User (from JWT / next-auth)

```typescript
interface SessionUser {
  id: string;
  email: string;
  fullName: string;
  companyName: string;
  // Token from external API for subsequent API calls
  accessToken: string;
}
```

## Validation Rules

### Step 1: Your Details

| Field | Rule | Error Message |
|-------|------|---------------|
| `fullName` | Required, min 2 chars | "Full name is required" / "Full name must be at least 2 characters" |
| `email` | Required, valid email format | "Email is required" / "Please enter a valid email address" |
| `companyName` | Required | "Company name is required" |
| `phoneNumber` | Optional; if provided, must be valid phone digits | "Please enter a valid phone number" |

### Step 2: Choose a Password

| Field | Rule | Error Message |
|-------|------|---------------|
| `password` | Required, min 8 chars, 1 uppercase, 1 lowercase, 1 digit, 1 special char | Shown as a live checklist (not error text) |
| `confirmPassword` | Required, must match `password` | "Passwords do not match" |

### Login

| Field | Rule | Error Message |
|-------|------|---------------|
| `email` | Required, valid email format | "Email is required" / "Please enter a valid email address" |
| `password` | Required | "Password is required" |

## State Transitions

### Signup Wizard Flow

```
[Login Screen] --("Sign Up" click)--> [Step 1: Your Details]
[Step 1] --("Next: Password" + valid)--> [Step 2: Choose a Password]
[Step 2] --("Next: Terms & Conditions" + valid)--> [Step 3: Terms & Conditions]
[Step 3] --("Done" click)--> [API: Create Account] --success--> [Authenticated Session] --> [Home Page]
                                                   --failure--> [Error Message on Step 3]

Back navigation:
[Step 2] --("Back")--> [Step 1] (data preserved)
[Step 3] --("Back")--> [Step 2] (data preserved)
```

### Login Flow

```
[Login Screen] --("Sign in" + valid)--> [API: POST /auth/signin] --success--> [Authenticated Session] --> [Home Page]
                                                                  --failure--> [Error Message on Login Screen]
```

### Guard: Direct URL Access

```
[Direct navigate to /signup/step-2 or /signup/step-3]
  --> Check completedSteps in Zustand store
    --> If previous steps not completed: redirect to /signup/step-1
    --> If completed: render requested step
```
