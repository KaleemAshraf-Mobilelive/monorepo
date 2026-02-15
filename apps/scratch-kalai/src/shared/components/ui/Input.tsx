'use client';

import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@shared/lib/cn';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, type = 'text', ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          'block w-full rounded-lg border bg-gray-50 px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-500 focus:border-primary-700 focus:ring-1 focus:ring-primary-700 focus:outline-none',
          error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-300',
          className,
        )}
        aria-invalid={error ? 'true' : undefined}
        {...props}
      />
    );
  },
);

Input.displayName = 'Input';

export { Input };
export type { InputProps };
