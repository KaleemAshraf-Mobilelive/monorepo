'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, type LoginFormData } from '@features/auth/schemas/login.schema';
import { AUTH_ROUTES, AUTH_ERRORS } from '@features/auth/constants/auth.constants';

export function useLoginForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setError(null);

    try {
      const result = await signIn('credentials', {
        email: data.email,
        password: data.password,
        redirect: false,
      });

      if (result?.ok) {
        router.push(AUTH_ROUTES.HOME);
      } else {
        setError(AUTH_ERRORS.INVALID_CREDENTIALS);
      }
    } catch {
      setError(AUTH_ERRORS.NETWORK_ERROR);
    } finally {
      setIsSubmitting(false);
    }
  };

  return { form, onSubmit, isSubmitting, error };
}
