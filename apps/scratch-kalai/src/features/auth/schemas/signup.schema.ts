import { z } from 'zod';

/**
 * Unified signup schema — source of truth for all fields.
 * Per-step schemas are derived via .pick().
 *
 * Note: The UI shows a single "Full name" field (matching Figma),
 * which is split into firstName/lastName when building the API payload.
 */
export const signupSchema = z.object({
  fullName: z
    .string()
    .min(1, 'Full name is required')
    .min(2, 'Full name must be at least 2 characters'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  companyName: z.string().min(1, 'Company name is required'),
  phoneCountryCode: z.string().min(1),
  phoneNumber: z.string().optional(),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/\d/, 'Password must contain at least one number')
    .regex(
      /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/,
      'Password must contain at least one special character',
    ),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
});

/** Step 1: Your Details */
export const stepOneSchema = signupSchema.pick({
  fullName: true,
  email: true,
  companyName: true,
  phoneCountryCode: true,
  phoneNumber: true,
});

/** Step 2: Choose a Password */
export const stepTwoSchema = signupSchema
  .pick({
    password: true,
    confirmPassword: true,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type SignupFormData = z.infer<typeof signupSchema>;
export type StepOneData = z.infer<typeof stepOneSchema>;
export type StepTwoData = z.infer<typeof stepTwoSchema>;

/**
 * Splits a full name into firstName and lastName.
 * If only one word, lastName defaults to empty string.
 */
export function splitFullName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) {
    return { firstName: parts[0], lastName: '' };
  }
  const firstName = parts[0];
  const lastName = parts.slice(1).join(' ');
  return { firstName, lastName };
}
