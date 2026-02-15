'use client';

import { cn } from '@shared/lib/cn';

interface Step {
  number: 1 | 2 | 3;
  label: string;
  description: string;
  icon: string;
}

const STEPS: Step[] = [
  { number: 1, label: 'Your details', description: 'Provide your personal details.', icon: '👤' },
  { number: 2, label: 'Choose a password', description: 'Choose a secure password.', icon: '🔑' },
  { number: 3, label: 'Terms & conditions sign off', description: 'Complete your purchase.', icon: '📋' },
];

interface SignupProgressSidebarProps {
  currentStep: 1 | 2 | 3;
  completedSteps: Set<1 | 2 | 3>;
}

export function SignupProgressSidebar({ currentStep, completedSteps }: SignupProgressSidebarProps) {
  return (
    <nav aria-label="Signup progress" className="flex flex-col gap-0">
      {STEPS.map((step, index) => {
        const isActive = step.number === currentStep;
        const isCompleted = completedSteps.has(step.number);
        const isLast = index === STEPS.length - 1;

        return (
          <div key={step.number} className="flex items-start gap-3">
            {/* Step indicator */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  'flex h-8 w-8 items-center justify-center rounded-full text-sm',
                  isActive && 'bg-primary-700 text-white',
                  isCompleted && !isActive && 'bg-green-500 text-white',
                  !isActive && !isCompleted && 'bg-gray-200 text-gray-500',
                )}
                aria-current={isActive ? 'step' : undefined}
              >
                {isCompleted && !isActive ? '✓' : step.icon}
              </div>
              {/* Connector line */}
              {!isLast && (
                <div
                  className={cn(
                    'mt-1 h-12 w-0.5',
                    isCompleted ? 'bg-green-500' : 'bg-gray-200',
                  )}
                />
              )}
            </div>

            {/* Step label and description */}
            <div className="pt-0.5">
              <p
                className={cn(
                  'text-sm font-semibold',
                  isActive && 'text-gray-900',
                  isCompleted && !isActive && 'text-gray-900',
                  !isActive && !isCompleted && 'text-gray-500',
                )}
              >
                {step.label}
              </p>
              <p
                className={cn(
                  'text-sm',
                  isActive || isCompleted ? 'text-gray-500' : 'text-gray-400',
                )}
              >
                {step.description}
              </p>
            </div>
          </div>
        );
      })}
    </nav>
  );
}
