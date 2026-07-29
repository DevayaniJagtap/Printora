'use client';

import type { UseFormRegisterReturn } from 'react-hook-form';
import FloatingField from '@/app/components/auth/FloatingField';
import { MOBILE_NUMBER_LENGTH, sanitizeMobileInput } from '@/lib/validators';

/**
 * The one mobile-number input used everywhere in the app (Sign Up, Edit
 * Profile, Address forms, ...). Filters to digits-only and caps at 10
 * characters as the user types, on top of the submit-time zod check
 * (mobileNumberSchema) the caller's form schema applies.
 */
export default function MobileNumberField({
  id,
  label,
  registration,
  error,
}: {
  id: string;
  label: string;
  registration: UseFormRegisterReturn;
  error?: string;
}) {
  const sanitizedRegistration: UseFormRegisterReturn = {
    ...registration,
    onChange: (e) => {
      e.target.value = sanitizeMobileInput(e.target.value);
      return registration.onChange(e);
    },
  };

  return (
    <FloatingField
      id={id}
      type="tel"
      label={label}
      autoComplete="tel"
      registration={sanitizedRegistration}
      error={error}
      inputMode="numeric"
      maxLength={MOBILE_NUMBER_LENGTH}
    />
  );
}
