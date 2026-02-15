'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { stepOneSchema, type StepOneData } from '@features/auth/schemas/signup.schema';
import { useSignupWizard } from '@features/auth/hooks/useSignupWizard';
import { AUTH_ROUTES, AUTH_ERRORS } from '@features/auth/constants/auth.constants';
import { checkEmailAvailability } from '@features/auth/services/auth.service';
import { FormField } from '@shared/components/ui/FormField';
import { PhoneInput } from '@shared/components/ui/PhoneInput';
import { Button } from '@shared/components/ui/Button';

export function SignupStepOne() {
  const router = useRouter();
  const store = useSignupWizard();
  const [emailError, setEmailError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<StepOneData>({
    resolver: zodResolver(stepOneSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: {
      fullName: store.fullName,
      email: store.email,
      companyName: store.companyName,
      phoneCountryCode: store.phoneCountryCode,
      phoneNumber: store.phoneNumber,
    },
  });

  const handleEmailBlur = async () => {
    const email = watch('email');
    if (!email || errors.email) {
      setEmailError(null);
      return;
    }
    try {
      const result = await checkEmailAvailability(email);
      if (!result.available) {
        setEmailError(AUTH_ERRORS.EMAIL_EXISTS);
      } else {
        setEmailError(null);
      }
    } catch {
      // Silently skip — rely on signup 409
      setEmailError(null);
    }
  };

  const onSubmit = (data: StepOneData) => {
    if (emailError) return;
    store.setStepOneData(data);
    store.markStepCompleted(1);
    store.setCurrentStep(2);
    router.push(AUTH_ROUTES.SIGNUP_STEP_2);
  };

  return (
    <div className="w-full max-w-md">
      <h1 className="mb-6 text-2xl font-semibold text-gray-900">Your details</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
        <FormField
          label="Full name"
          placeholder="e.g John Doe"
          error={errors.fullName?.message}
          {...register('fullName')}
        />

        <FormField
          label="Email"
          type="email"
          placeholder="e.g johndoe@gmail.com"
          error={errors.email?.message || emailError || undefined}
          {...register('email', { onBlur: handleEmailBlur })}
        />

        <FormField
          label="Company name"
          placeholder="e.g ACME"
          error={errors.companyName?.message}
          {...register('companyName')}
        />

        <FormField label="Phone number" error={errors.phoneNumber?.message}>
          <PhoneInput
            value={watch('phoneNumber') ?? ''}
            countryCode={watch('phoneCountryCode')}
            onChange={(val) => setValue('phoneNumber', val)}
            onCountryCodeChange={(code) => setValue('phoneCountryCode', code)}
            placeholder="e.g +1 123 456789"
            error={!!errors.phoneNumber}
          />
        </FormField>

        <div className="mt-2 flex items-center gap-3">
          <Button
            type="button"
            variant="secondary"
            onClick={() => router.push(AUTH_ROUTES.LOGIN)}
          >
            &lt; Back
          </Button>
          <Button type="submit" className="flex-1">Next: Password</Button>
        </div>
      </form>
    </div>
  );
}
