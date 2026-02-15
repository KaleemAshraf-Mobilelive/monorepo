'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useSignupWizard } from '@features/auth/hooks/useSignupWizard';
import { SignupProgressSidebar } from '@features/auth/components/SignupProgressSidebar';
import { AUTH_ROUTES } from '@features/auth/constants/auth.constants';

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  const currentStep = useSignupWizard((s) => s.currentStep);
  const completedSteps = useSignupWizard((s) => s.completedSteps);
  const pathname = usePathname();
  const router = useRouter();

  // Step guard: redirect to step-1 if trying to access step-2 or step-3 without completing prior steps
  useEffect(() => {
    if (pathname === AUTH_ROUTES.SIGNUP_STEP_2 && !completedSteps.has(1)) {
      router.replace(AUTH_ROUTES.SIGNUP_STEP_1);
    } else if (pathname === AUTH_ROUTES.SIGNUP_STEP_3 && (!completedSteps.has(1) || !completedSteps.has(2))) {
      router.replace(AUTH_ROUTES.SIGNUP_STEP_1);
    }
  }, [pathname, completedSteps, router]);

  return (
    <div className="flex w-full">
      {/* Left sidebar — progress indicator (fixed width panel) */}
      <aside className="hidden w-[440px] shrink-0 border-r border-gray-100 md:block">
        <div className="px-8 pt-8">
          <SignupProgressSidebar currentStep={currentStep} completedSteps={completedSteps} />
        </div>
      </aside>

      {/* Right content — step form */}
      <div className="flex flex-1 items-start justify-center px-8 pt-8">{children}</div>
    </div>
  );
}
