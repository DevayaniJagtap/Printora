'use client';

import { AlertCircle } from 'lucide-react';
import type { UseFormRegisterReturn } from 'react-hook-form';

// Floating-label input — label sits at small size above the value
// when filled or focused, drops to full size when empty and unfocused.
export default function FloatingField({
  id,
  type,
  label,
  registration,
  error,
  suffix,
  autoComplete,
  inputMode,
  maxLength,
}: {
  id: string;
  type: string;
  label: string;
  registration: UseFormRegisterReturn;
  error?: string;
  suffix?: React.ReactNode;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode'];
  maxLength?: number;
}) {
  const borderClass = error
    ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
    : 'border-[#E2E8F0] focus:border-[#2563EB] focus:ring-blue-100';

  const labelColor = error ? 'text-red-500 peer-focus:text-red-500' : 'text-[#94A3B8] peer-focus:text-[#2563EB]';

  return (
    <div>
      <div className="relative">
        <input
          {...registration}
          id={id}
          type={type}
          placeholder=" "
          autoComplete={autoComplete}
          inputMode={inputMode}
          maxLength={maxLength}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={[
            'peer w-full rounded-xl border bg-[#F8FAFC] px-4 pb-2.5 pt-6 text-[14px] text-[#0F172A]',
            'outline-none transition duration-150 focus:bg-white focus:ring-2',
            suffix ? 'pr-11' : '',
            borderClass,
          ].join(' ')}
        />
        <label
          htmlFor={id}
          className={[
            'pointer-events-none absolute left-4 select-none transition-all duration-150',
            // Floated state (has value OR focused)
            'top-2 text-[11px] font-medium leading-none',
            // Empty + unfocused state — label sits in center of input
            'peer-placeholder-shown:top-[17px] peer-placeholder-shown:text-[14px] peer-placeholder-shown:font-normal',
            // Focus overrides placeholder-shown
            'peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-medium',
            labelColor,
          ].join(' ')}
        >
          {label}
        </label>
        {suffix && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            {suffix}
          </div>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-600">
          <AlertCircle className="h-3.5 w-3.5 flex-none" />
          {error}
        </p>
      )}
    </div>
  );
}
