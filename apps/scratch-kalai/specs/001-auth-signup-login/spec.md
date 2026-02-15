# Feature Specification: Authentication — Sign Up & Login

**Feature Branch**: `001-auth-signup-login`
**Created**: 2026-02-13
**Status**: Draft
**Input**: User description: "Building a real estate site where a builder and quality controller can sign up / login. Same auth flow for all roles. 4 screens derived from Figma wireframes (Kal AI Wireframes — Phase 2)."

**Figma Source**: [Kal AI Wireframes — Phase 2, node 2633-29424](https://www.figma.com/design/XjmYH9wArN8f2h4IVh8ztR/Kal-AI-Wireframes---Phase-2?node-id=2633-29424&m=dev)

## Screen Inventory (from Figma)

| # | Screen | Key Elements | Purpose |
|---|--------|--------------|---------|
| 1 | **Login** | Kal AI logo, "Login" heading, Email field, Password field, "Forgot password?" link, "Sign in" button (primary), "Don't have an account?" text, "Sign Up" button (secondary/outline) | Returning-user authentication |
| 2 | **Sign Up — Step 1: Your Details** | Left sidebar with 3-step progress indicator (Your details → Choose a password → Terms & conditions sign off), Full name field, Email field, Company name field, Phone number field with country-code selector (+1), "Back" and "Next: Password" buttons | Collect personal & company info |
| 3 | **Sign Up — Step 2: Choose a Password** | Same left sidebar progress (step 2 active), Password field, Confirm password field, "Back" and "Next: Terms & Conditions" buttons | Set secure credentials |
| 4 | **Sign Up — Step 3: Terms & Conditions** | Same left sidebar progress (step 3 active), Large scrollable content area for T&C text, "Back" and "Done" buttons | Legal acceptance before account creation |

## Assumptions

- **No role differentiation in auth**: The sign-up and login flow is identical for all users regardless of role (Builder, Quality Controller, or any future role). Role-based experiences, if needed, will be addressed in a separate feature.
- **Authentication method**: Email + password (as shown in the wireframes). No social/SSO login.
- **Password policy**: Industry-standard minimums — at least 8 characters, at least one uppercase letter, one lowercase letter, one number, and one special character.
- **"Forgot password?" flow**: The wireframe includes the link but the full reset flow (email, token, new password screen) is out of scope for this feature and will be addressed separately.
- **Terms & Conditions content**: Static legal text provided by the business. The system only needs to display it and capture acceptance.
- **Phone number**: Optional field with international country-code selector (defaulting to +1 Canada as shown in the wireframe).
- **Design system**: Inter font family, color tokens as defined in Figma (primary/700 #1A56DB for primary buttons, gray scale for inputs/text, white backgrounds).
- **Post-login destination**: All authenticated users land on the same home/dashboard page after login or sign-up completion.

## User Scenarios & Testing *(mandatory)*

### User Story 1 — New User Signs Up (Priority: P1)

A new user visits the Kal AI real estate platform for the first time. From the Login screen they click "Sign Up" and are taken through a 3-step wizard: entering their personal details, choosing a password, and accepting the terms & conditions. Upon completion their account is created and they are directed to the home page.

**Why this priority**: Without sign-up, no users can access the system. This is the foundational onboarding flow that every other feature depends on.

**Independent Test**: Can be fully tested by navigating to the sign-up flow, completing all 3 steps with valid data, and verifying that an account is created and the user lands on the home page.

**Acceptance Scenarios**:

1. **Given** an unauthenticated user on the Login screen, **When** they click "Sign Up", **Then** they are navigated to Step 1 ("Your Details") with the progress sidebar showing step 1 as active.
2. **Given** the user is on Step 1, **When** they fill in Full name, Email, Company name, and Phone number with valid data and click "Next: Password", **Then** they advance to Step 2 ("Choose a Password") and the progress sidebar updates to show step 2 as active.
3. **Given** the user is on Step 2, **When** they enter a password that meets the policy and a matching confirmation, and click "Next: Terms & Conditions", **Then** they advance to Step 3.
4. **Given** the user is on Step 3, **When** they scroll through the Terms & Conditions content and click "Done", **Then** their account is created, they are authenticated, and redirected to the home page.
5. **Given** the user is on any step (2 or 3), **When** they click "Back", **Then** they return to the previous step with their previously entered data preserved.

---

### User Story 2 — Returning User Logs In (Priority: P1)

A registered user returns to the platform and logs in using their email and password. After successful authentication they are directed to the home page.

**Why this priority**: Login is equally critical to sign-up — without it, returning users cannot access the system. Co-priority P1 with sign-up.

**Independent Test**: Can be tested by navigating to the Login screen, entering valid credentials, and verifying the user is authenticated and routed to the home page.

**Acceptance Scenarios**:

1. **Given** an unauthenticated user on the Login screen, **When** they enter a valid email and password and click "Sign in", **Then** they are authenticated and redirected to the home page.
2. **Given** a user on the Login screen, **When** they enter an unregistered email or incorrect password and click "Sign in", **Then** they see a human-readable error message (e.g., "Invalid email or password. Please try again.") and remain on the Login screen.
3. **Given** a user on the Login screen, **When** they leave the Email or Password field empty and click "Sign in", **Then** inline validation messages appear on the empty fields.

---

### User Story 3 — Sign-Up Validation & Error Handling (Priority: P2)

During sign-up, the system validates all user input at each step and prevents progression until errors are corrected. This ensures data quality and provides a smooth user experience.

**Why this priority**: Essential for data integrity but the sign-up happy path (US1) delivers value on its own.

**Independent Test**: Can be tested by attempting to proceed through sign-up steps with invalid or missing data and verifying that appropriate validation messages appear.

**Acceptance Scenarios**:

1. **Given** the user is on Step 1, **When** they click "Next: Password" with any required field empty, **Then** inline validation errors appear on each empty required field and the user remains on Step 1.
2. **Given** the user is on Step 1, **When** they enter an email in an invalid format, **Then** an inline validation message appears (e.g., "Please enter a valid email address").
3. **Given** the user is on Step 1, **When** they enter an email that is already registered, **Then** a validation message appears (e.g., "An account with this email already exists. Please log in instead.").
4. **Given** the user is on Step 2, **When** they enter a password that does not meet the policy, **Then** inline feedback indicates which requirements are unmet.
5. **Given** the user is on Step 2, **When** the password and confirm-password fields do not match, **Then** a validation message appears (e.g., "Passwords do not match").

---

### Edge Cases

- What happens when a user navigates directly to Step 2 or Step 3 URL without completing previous steps? System MUST redirect them back to Step 1.
- What happens when a user's session expires mid-sign-up? System MUST inform the user and restart the flow from Step 1.
- What happens when the user double-clicks "Done" on Step 3? System MUST prevent duplicate account creation (button disables after first click).
- How does the system handle network failure during account creation? A clear error message MUST appear with the option to retry.
- What happens if Terms & Conditions content fails to load? System MUST display an error and disable the "Done" button until content is available.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display a Login screen with Email field, Password field, "Forgot password?" link, "Sign in" primary button, and "Sign Up" secondary button, matching the Figma wireframe layout.
- **FR-002**: System MUST authenticate users using email and password credentials.
- **FR-003**: System MUST display human-readable, actionable error messages for failed login attempts without revealing whether the email or password was incorrect.
- **FR-004**: System MUST provide a 3-step sign-up wizard with a persistent left-sidebar progress indicator showing: (1) Your Details, (2) Choose a Password, (3) Terms & Conditions Sign Off.
- **FR-005**: Step 1 ("Your Details") MUST collect: Full name (required), Email (required), Company name (required), Phone number with country-code selector (optional).
- **FR-006**: Step 2 ("Choose a Password") MUST collect: Password (required), Confirm password (required). Passwords MUST meet the defined password policy.
- **FR-007**: Step 3 ("Terms & Conditions") MUST display the full terms & conditions text in a scrollable area and provide "Back" and "Done" buttons.
- **FR-008**: Clicking "Done" on Step 3 MUST create the user account and establish an authenticated session.
- **FR-009**: The "Back" button on each step MUST navigate to the previous step while preserving all previously entered data.
- **FR-010**: System MUST validate all form inputs inline (on blur or on submit) and prevent step advancement until validation passes.
- **FR-011**: System MUST prevent duplicate accounts by checking email uniqueness during sign-up.
- **FR-012**: After successful login or sign-up, system MUST redirect the user to the home page.
- **FR-013**: System MUST disable the "Done" button after first click to prevent duplicate submissions.
- **FR-014**: All screens MUST display the Kal AI logo in the top-left corner as shown in the wireframes.
- **FR-015**: System MUST follow the design tokens from the Figma wireframes: Inter font family, primary/700 (#1A56DB) for primary actions, gray scale for form elements, consistent spacing and border radius (8px inputs, 12px card).

### Key Entities

- **User**: Represents a registered individual. Key attributes: full name, email (unique), company name, phone number (optional with country code), password (hashed), account status, creation date.
- **Terms Acceptance**: Records that a user accepted the terms & conditions. Key attributes: user reference, version of T&C accepted, acceptance timestamp.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can complete the full sign-up flow (all 3 steps) in under 2 minutes on a desktop browser.
- **SC-002**: 95% of users who begin sign-up successfully complete all 3 steps without abandoning (measured via funnel analytics).
- **SC-003**: Login screen loads and becomes interactive within 1 second on a standard broadband connection.
- **SC-004**: Users see validation feedback within 300 milliseconds of triggering validation (blur or submit).
- **SC-005**: System supports at least 500 concurrent sign-up or login attempts without degradation.
- **SC-006**: Zero duplicate accounts are created for the same email address under any condition (including rapid double-submission).
- **SC-007**: All 4 screens match the Figma wireframes in layout, spacing, typography, and color within acceptable tolerance (verified by visual review).
