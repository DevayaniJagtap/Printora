/* ─────────────────────────────────────────────────────────────
   Printora – Payment utility (UI only, no real gateway)
   Pure — validates + builds a masked, display-safe PaymentInfo
   snapshot (never a full card number or CVV). Reused by both
   actions/payment.ts (server-side persistence) and the payment
   form (client-side, for instant inline validation).
   ───────────────────────────────────────────────────────────── */

import type { Result } from '@/types/result';
import type { PaymentInfo, PaymentInput } from '@/types/payment';

export function isValidCardNumber(cardNumber: string): boolean {
  return /^\d{16}$/.test(cardNumber.replace(/\s/g, ''));
}

export function isValidExpiry(expiry: string): boolean {
  const match = /^(\d{2})\/(\d{2})$/.exec(expiry.trim());
  if (!match) return false;
  const month = parseInt(match[1], 10);
  const year = 2000 + parseInt(match[2], 10);
  if (month < 1 || month > 12) return false;
  const expiryDate = new Date(year, month, 0, 23, 59, 59);
  return expiryDate.getTime() >= Date.now();
}

export function isValidCVV(cvv: string): boolean {
  return /^\d{3,4}$/.test(cvv.trim());
}

export function isValidUpiId(upiId: string): boolean {
  return /^[\w.-]+@[\w.-]+$/.test(upiId.trim());
}

function maskCardNumber(cardNumber: string): string {
  const digits = cardNumber.replace(/\s/g, '');
  return `**** **** **** ${digits.slice(-4)}`;
}

/** Validates the raw input and builds the masked PaymentInfo snapshot — never persists. */
export function buildPaymentInfo(input: PaymentInput): Result<PaymentInfo> {
  if (input.method === 'credit-card' || input.method === 'debit-card') {
    if (!input.cardHolder?.trim()) return { success: false, error: 'Card holder name is required.' };
    if (!input.cardNumber || !isValidCardNumber(input.cardNumber)) {
      return { success: false, error: 'Enter a valid 16-digit card number.' };
    }
    if (!input.expiry || !isValidExpiry(input.expiry)) {
      return { success: false, error: 'Enter a valid, non-expired expiry date (MM/YY).' };
    }
    if (!input.cvv || !isValidCVV(input.cvv)) {
      return { success: false, error: 'Enter a valid CVV.' };
    }
    return {
      success: true,
      data: {
        method: input.method,
        cardHolder: input.cardHolder.trim(),
        cardNumberMasked: maskCardNumber(input.cardNumber),
        expiry: input.expiry.trim(),
        updatedAt: new Date().toISOString(),
      },
    };
  }

  if (input.method === 'upi') {
    if (!input.upiId || !isValidUpiId(input.upiId)) {
      return { success: false, error: 'Enter a valid UPI ID (e.g. name@bank).' };
    }
    return { success: true, data: { method: 'upi', upiId: input.upiId.trim(), updatedAt: new Date().toISOString() } };
  }

  if (input.method === 'net-banking') {
    if (!input.bankName?.trim()) return { success: false, error: 'Please select your bank.' };
    return {
      success: true,
      data: { method: 'net-banking', bankName: input.bankName.trim(), updatedAt: new Date().toISOString() },
    };
  }

  // cod
  return { success: true, data: { method: 'cod', updatedAt: new Date().toISOString() } };
}
