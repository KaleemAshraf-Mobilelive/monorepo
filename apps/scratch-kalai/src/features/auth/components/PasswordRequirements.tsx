'use client';

import { PASSWORD_RULES } from '@features/auth/constants/auth.constants';

interface PasswordRequirementsProps {
  password: string;
}

export function PasswordRequirements({ password }: PasswordRequirementsProps) {
  return (
    <ul className="mt-2 flex flex-col gap-1" aria-label="Password requirements">
      {PASSWORD_RULES.map((rule) => {
        const met = password.length > 0 && rule.test(password);
        return (
          <li
            key={rule.key}
            className={`flex items-center gap-2 text-xs ${met ? 'text-green-500' : 'text-gray-500'}`}
          >
            <span aria-hidden="true">{met ? '✓' : '○'}</span>
            <span>{rule.label}</span>
          </li>
        );
      })}
    </ul>
  );
}
