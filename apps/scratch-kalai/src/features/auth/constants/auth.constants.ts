export const AUTH_ROUTES = {
  LOGIN: '/login',
  SIGNUP: '/signup',
  SIGNUP_STEP_1: '/signup/step-1',
  SIGNUP_STEP_2: '/signup/step-2',
  SIGNUP_STEP_3: '/signup/step-3',
  HOME: '/',
} as const;

export const AUTH_ERRORS = {
  INVALID_CREDENTIALS: 'Invalid email or password. Please try again.',
  NETWORK_ERROR: 'Unable to connect. Please check your internet connection and try again.',
  EMAIL_EXISTS: 'An account with this email already exists. Please log in instead.',
  GENERIC_ERROR: 'Something went wrong. Please try again.',
  SESSION_EXPIRED: 'Your session has expired. Please start again.',
} as const;

export const PASSWORD_RULES = [
  { key: 'minLength', label: 'At least 8 characters', test: (v: string) => v.length >= 8 },
  { key: 'uppercase', label: 'One uppercase letter (A-Z)', test: (v: string) => /[A-Z]/.test(v) },
  { key: 'lowercase', label: 'One lowercase letter (a-z)', test: (v: string) => /[a-z]/.test(v) },
  { key: 'number', label: 'One number (0-9)', test: (v: string) => /\d/.test(v) },
  {
    key: 'special',
    label: 'One special character (!@#$%^&*)',
    test: (v: string) => /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(v),
  },
] as const;

export const TERMS_VERSION = '1.0.0';
