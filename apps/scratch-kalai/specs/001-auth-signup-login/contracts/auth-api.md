# API Contracts: Authentication

**Feature**: `001-auth-signup-login` | **Date**: 2026-02-13
**Base URL**: `https://api.hellokal.ai`

---

## 1. Login

### `POST /auth/signin`

Authenticates a user with email and password. This is the existing Kal AI API endpoint.

**Request**:

```json
{
  "email": "johndoe@gmail.com",
  "password": "SecurePass1!"
}
```

| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| `email` | string | Yes | Valid email format |
| `password` | string | Yes | Non-empty |

**Response — 200 OK**:

```json
{
  "user": {
    "id": "uuid-string",
    "email": "johndoe@gmail.com",
    "fullName": "John Doe",
    "companyName": "ACME"
  },
  "accessToken": "jwt-token-string",
  "refreshToken": "refresh-token-string"
}
```

**Response — 401 Unauthorized**:

```json
{
  "error": "Invalid credentials",
  "message": "The email or password you entered is incorrect."
}
```

**Response — 422 Validation Error**:

```json
{
  "error": "Validation failed",
  "message": "Invalid email format",
  "details": [
    { "field": "email", "message": "Must be a valid email address" }
  ]
}
```

**Client handling**:
- On 200: next-auth `authorize` returns user object → session created → redirect to `/`
- On 401: Display "Invalid email or password. Please try again." on login form
- On 422: Map field errors to inline validation messages
- On network error: Display "Unable to connect. Please check your internet connection and try again."

**Integration with next-auth**:
```
next-auth Credentials provider → authorize(credentials) → fetch POST /auth/signin → parse response → return user | null
```

---

## 2. Sign Up

### `POST /auth/signup`

Creates a new user account. Called once on Step 3 "Done" with all data from Steps 1-2.

> **Note**: The exact signup endpoint URL is assumed to be `POST /auth/signup` based on the pattern of `/auth/signin`. This MUST be confirmed with the backend team. If different, update `auth.service.ts` accordingly.

**Request**:

```json
{
  "fullName": "John Doe",
  "email": "johndoe@gmail.com",
  "companyName": "ACME",
  "phoneNumber": "+11234567890",
  "password": "SecurePass1!",
  "termsVersion": "1.0.0"
}
```

| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| `fullName` | string | Yes | Min 2 characters |
| `email` | string | Yes | Valid email, unique |
| `companyName` | string | Yes | Non-empty |
| `phoneNumber` | string | No | E.164 format (`+{country}{number}`) |
| `password` | string | Yes | Meets password policy |
| `termsVersion` | string | Yes | Version string of accepted T&C |

**Response — 201 Created**:

```json
{
  "user": {
    "id": "uuid-string",
    "email": "johndoe@gmail.com",
    "fullName": "John Doe",
    "companyName": "ACME"
  },
  "accessToken": "jwt-token-string",
  "refreshToken": "refresh-token-string"
}
```

**Response — 409 Conflict** (duplicate email):

```json
{
  "error": "Email already exists",
  "message": "An account with this email already exists."
}
```

**Response — 422 Validation Error**:

```json
{
  "error": "Validation failed",
  "details": [
    { "field": "password", "message": "Password does not meet requirements" },
    { "field": "email", "message": "Invalid email format" }
  ]
}
```

**Client handling**:
- On 201: Call `signIn("credentials", { email, password })` to establish next-auth session → redirect to `/`
- On 409: Navigate back to Step 1, show "An account with this email already exists. Please log in instead." on the email field
- On 422: Map field errors to the appropriate step and navigate there
- On network error: Display error on Step 3 with "Retry" option

---

## 3. Email Uniqueness Check (Optional — Progressive Enhancement)

### `GET /auth/check-email?email={email}`

Checks if an email is already registered. Called on Step 1 when the email field loses focus.

> **Note**: This endpoint is optional. If not available from the backend, duplicate email detection falls back to the 409 response on signup submission.

**Request**: Query parameter `email` (URL-encoded)

**Response — 200 OK**:

```json
{
  "available": true
}
```

or

```json
{
  "available": false
}
```

**Client handling**:
- If `available: false`: Show inline error "An account with this email already exists. Please log in instead."
- If endpoint doesn't exist (404): Silently skip — rely on signup 409 response

---

## Client-Side API Service Interface

The `auth.service.ts` module exposes these functions:

```typescript
interface AuthService {
  /** POST /auth/signin — called by next-auth authorize */
  signIn(email: string, password: string): Promise<SignInResponse>;

  /** POST /auth/signup — called on Step 3 "Done" */
  signUp(payload: SignupPayload): Promise<SignUpResponse>;

  /** GET /auth/check-email — called on Step 1 email blur (optional) */
  checkEmailAvailability(email: string): Promise<{ available: boolean }>;
}
```

All functions use the shared `api-client.ts` fetch wrapper which:
- Prepends `NEXT_PUBLIC_API_URL` to relative paths
- Sets `Content-Type: application/json`
- Parses JSON responses
- Throws typed `ApiError` on non-2xx responses
- Includes request timeout (10s default)
