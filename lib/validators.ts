/* ─────────────────────────────────────────────────────────────
   Printora – Shared field validators
   Single source of truth for validation rules used by more than
   one form/domain. Client components import sanitizeMobileInput
   (live filtering) + mobileNumberSchema (submit-time zod check);
   Server Actions import isValidMobileNumber for the same rule
   enforced server-side, so nothing can bypass it.
   ───────────────────────────────────────────────────────────── */

import { z } from 'zod';

export const MOBILE_NUMBER_LENGTH = 10;
export const MOBILE_NUMBER_ERROR = 'Mobile number must be exactly 10 digits.';

/** Strips everything but digits and truncates to 10 — call this on every keystroke so invalid characters never persist. */
export function sanitizeMobileInput(value: string): string {
  return value.replace(/\D/g, '').slice(0, MOBILE_NUMBER_LENGTH);
}

/** Exactly 10 digits — the only valid shape for a mobile number anywhere in this app. */
export function isValidMobileNumber(value: string): boolean {
  return /^\d{10}$/.test(value.trim());
}

/** Drop this into any zod form schema: `mobile: mobileNumberSchema` or `phone: mobileNumberSchema`. */
export const mobileNumberSchema = z
  .string()
  .min(1, 'Mobile number is required')
  .regex(/^\d{10}$/, MOBILE_NUMBER_ERROR);
