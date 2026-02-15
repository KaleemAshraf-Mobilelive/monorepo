'use client';

import type { ReactNode } from 'react';
import { cn } from '@shared/lib/cn';
import { Input } from '@shared/components/ui/Input';

interface FormFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  children?: ReactNode;
}

export function FormField({ label, error, className, id, children, ...inputProps }: FormFieldProps) {
  const fieldId = id || label.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={fieldId} className="text-sm font-medium text-gray-900">
        {label}
      </label>
      {children ? children : <Input id={fieldId} error={!!error} {...inputProps} />}
      {error && (
        <p className="text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
