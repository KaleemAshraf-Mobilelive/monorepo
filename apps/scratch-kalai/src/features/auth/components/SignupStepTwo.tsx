'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { stepTwoSchema, type StepTwoData } from '@features/auth/schemas/signup.schema';
import { useSignupWizard } from '@features/auth/hooks/useSignupWizard';
import { AUTH_ROUTES } from '@features/auth/constants/auth.constants';
import { PasswordRequirements } from '@features/auth/components/PasswordRequirements';
import { FormField } from '@shared/components/ui/FormField';
import { Button } from '@shared/components/ui/Button';

export function SignupStepTwo() {
  const router = useRouter();
  const store = useSignupWizard();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<StepTwoData>({
    resolver: zodResolver(stepTwoSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: {
      password: store.password,
      confirmPassword: store.confirmPassword,
    },
  });

  const onSubmit = (data: StepTwoData) => {
    store.setStepTwoData(data);
    store.markStepCompleted(2);
    store.setCurrentStep(3);
    router.push(AUTH_ROUTES.SIGNUP_STEP_3);
  };

  const handleBack = () => {
    store.setCurrentStep(1);
    router.push(AUTH_ROUTES.SIGNUP_STEP_1);
  };

  return (
    <div className="w-full max-w-md">
      <h1 className="mb-6 text-2xl font-semibold text-gray-900">Choose a password</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
        <div>
          <FormField
            label="Password"
            type="password"
            placeholder="Create a password"
            error={errors.password?.message}
            {...register('password')}
          />
          <PasswordRequirements password={watch('password') || ''} />
        </div>

        <FormField
          label="Confirm password"
          type="password"
          placeholder="Confirm your password"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />

        <div className="mt-2 flex items-center gap-3">
          <Button type="button" variant="secondary" onClick={handleBack}>
            &lt; Back
          </Button>
          <Button type="submit" className="flex-1">Next: Terms &amp; Conditions</Button>
        </div>
      </form>
    </div>
  );
}
