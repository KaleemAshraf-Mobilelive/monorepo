import { apiClient } from '@shared/lib/api-client';
import type { SignInApiResponse, SignUpApiResponse, SignupPayload } from '@features/auth/types/auth.types';

/**
 * POST /auth/signin — called by next-auth authorize
 */
export async function signIn(email: string, password: string): Promise<SignInApiResponse> {
  return apiClient<SignInApiResponse>('/auth/signin', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

/**
 * POST /auth/signup — called on Step 3 "Done"
 */
export async function signUp(payload: SignupPayload): Promise<SignUpApiResponse> {
  return apiClient<SignUpApiResponse>('/auth/signup', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

/**
 * GET /auth/check-email — optional progressive enhancement
 * Called on Step 1 email blur to check availability.
 */
export async function checkEmailAvailability(
  email: string,
): Promise<{ available: boolean }> {
  try {
    return await apiClient<{ available: boolean }>(
      `/auth/check-email?email=${encodeURIComponent(email)}`,
      { method: 'GET' },
    );
  } catch {
    // If endpoint doesn't exist, silently return available
    return { available: true };
  }
}
