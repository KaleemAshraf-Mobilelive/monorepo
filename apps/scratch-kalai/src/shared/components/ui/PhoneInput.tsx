'use client';

import { forwardRef, useState } from 'react';
import { cn } from '@shared/lib/cn';

interface PhoneInputProps {
  value?: string;
  countryCode?: string;
  onChange?: (fullNumber: string) => void;
  onCountryCodeChange?: (code: string) => void;
  onBlur?: () => void;
  error?: boolean;
  placeholder?: string;
  name?: string;
  id?: string;
}

const COUNTRY_CODES = [
  { code: '+1', label: 'US/CA', flag: '🇺🇸' },
  { code: '+44', label: 'UK', flag: '🇬🇧' },
  { code: '+91', label: 'IN', flag: '🇮🇳' },
  { code: '+61', label: 'AU', flag: '🇦🇺' },
  { code: '+86', label: 'CN', flag: '🇨🇳' },
  { code: '+49', label: 'DE', flag: '🇩🇪' },
  { code: '+33', label: 'FR', flag: '🇫🇷' },
  { code: '+81', label: 'JP', flag: '🇯🇵' },
  { code: '+92', label: 'PK', flag: '🇵🇰' },
];

const PhoneInput = forwardRef<HTMLInputElement, PhoneInputProps>(
  (
    {
      value = '',
      countryCode = '+1',
      onChange,
      onCountryCodeChange,
      onBlur,
      error,
      placeholder = 'Phone number',
      name,
      id,
    },
    ref,
  ) => {
    const [selectedCode, setSelectedCode] = useState(countryCode);

    const handleCodeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      const newCode = e.target.value;
      setSelectedCode(newCode);
      onCountryCodeChange?.(newCode);
    };

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const digits = e.target.value.replace(/[^\d]/g, '');
      onChange?.(digits);
    };

    return (
      <div className="flex">
        <select
          className={cn(
            'rounded-l-lg border border-r-0 bg-gray-50 px-3 py-2.5 text-sm text-gray-900 focus:border-primary-700 focus:ring-1 focus:ring-primary-700 focus:outline-none',
            error ? 'border-red-500' : 'border-gray-300',
          )}
          value={selectedCode}
          onChange={handleCodeChange}
          aria-label="Country code"
        >
          {COUNTRY_CODES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.flag} {c.code}
            </option>
          ))}
        </select>
        <input
          ref={ref}
          type="tel"
          name={name}
          id={id}
          className={cn(
            'block w-full rounded-r-lg border bg-gray-50 px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-500 focus:border-primary-700 focus:ring-1 focus:ring-primary-700 focus:outline-none',
            error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-300',
          )}
          placeholder={placeholder}
          value={value}
          onChange={handlePhoneChange}
          onBlur={onBlur}
          aria-invalid={error ? 'true' : undefined}
        />
      </div>
    );
  },
);

PhoneInput.displayName = 'PhoneInput';

export { PhoneInput };
export type { PhoneInputProps };
