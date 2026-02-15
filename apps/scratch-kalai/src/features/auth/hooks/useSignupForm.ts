'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useSignupWizard } from '@features/auth/hooks/useSignupWizard';
import { signUp } from '@features/auth/services/auth.service';
import { AUTH_ROUTES, AUTH_ERRORS } from '@features/auth/constants/auth.constants';
import { ApiError } from '@shared/lib/api-client';

export function useSignupForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const store = useSignupWizard();

  const submitSignup = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setError(null);

    try {
      const payload = store.getSignupPayload();
      await signUp(payload);

      // Auto-login after successful signup
      const result = await signIn('credentials', {
        email: payload.email,
        password: payload.password,
        redirect: false,
      });

      if (result?.ok) {
        store.reset();
        router.push(AUTH_ROUTES.HOME);
      } else {
        setError(AUTH_ERRORS.GENERIC_ERROR);
      }
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.statusCode === 409) {
          setError(AUTH_ERRORS.EMAIL_EXISTS);
        } else {
          setError(err.message);
        }
      } else {
        setError(AUTH_ERRORS.NETWORK_ERROR);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return { submitSignup, isSubmitting, error };
}
