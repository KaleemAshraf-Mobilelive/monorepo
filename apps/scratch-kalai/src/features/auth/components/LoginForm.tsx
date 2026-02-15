'use client';

import Link from 'next/link';
import { useLoginForm } from '@features/auth/hooks/useLoginForm';
import { AUTH_ROUTES } from '@features/auth/constants/auth.constants';
import { FormField } from '@shared/components/ui/FormField';
import { Button } from '@shared/components/ui/Button';

export function LoginForm() {
  const { form, onSubmit, isSubmitting, error } = useLoginForm();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = form;

  return (
    <div className="w-full max-w-[444px]">
      <h1 className="mb-6 text-center text-2xl font-semibold text-black">Login</h1>

      <div className="rounded-xl border border-gray-200 bg-white p-6">
        {error && (
          <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
          <FormField
            label="Email"
            type="email"
            placeholder="e.g johndoe@gmail.com"
            error={errors.email?.message}
            {...register('email')}
          />

          <FormField
            label="Password"
            type="password"
            placeholder="••••••••"
            error={errors.password?.message}
            {...register('password')}
          />

          <div className="flex justify-end">
            <Link
              href="#"
              className="text-sm font-semibold text-social-twitter hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          <Button type="submit" isLoading={isSubmitting} disabled={isSubmitting} className="w-full">
            Sign in
          </Button>

          <div className="mt-8 text-center text-sm font-medium text-gray-700">
            Don&apos;t have an account?
          </div>

          <Link href={AUTH_ROUTES.SIGNUP} className="w-full">
            <Button type="button" variant="secondary" className="w-full">
              Sign Up
            </Button>
          </Link>
        </form>
      </div>
    </div>
  );
}
