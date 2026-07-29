'use server';

/* ─────────────────────────────────────────────────────────────
   Printora Admin – Site Settings
   A single singleton document ({ key: 'site' }). Read/write only —
   not yet consumed by the live checkout flow (see models/Settings.ts).
   ───────────────────────────────────────────────────────────── */

import { dbConnect } from '@/lib/mongodb';
import { requireAdmin } from '@/lib/admin';
import { Settings } from '@/models/Settings';
import type { Result } from '@/types/result';

export interface SiteSettings {
  websiteName: string;
  contactEmail: string;
  supportNumber: string;
  currency: string;
  deliveryCharges: number;
  taxPercentage: number;
}

export async function getSettings(): Promise<SiteSettings> {
  await requireAdmin();
  await dbConnect();

  const doc = await Settings.findOneAndUpdate(
    { key: 'site' },
    { $setOnInsert: { key: 'site', updatedAt: new Date().toISOString() } },
    { upsert: true, new: true },
  ).lean();

  return {
    websiteName: doc.websiteName,
    contactEmail: doc.contactEmail,
    supportNumber: doc.supportNumber,
    currency: doc.currency,
    deliveryCharges: doc.deliveryCharges,
    taxPercentage: doc.taxPercentage,
  };
}

function validateSettings(input: SiteSettings): string | null {
  if (!input.websiteName.trim()) return 'Website name is required.';
  if (!input.contactEmail.trim()) return 'Contact email is required.';
  if (!input.supportNumber.trim()) return 'Support number is required.';
  if (!input.currency.trim()) return 'Currency is required.';
  if (!Number.isFinite(input.deliveryCharges) || input.deliveryCharges < 0) return 'Enter a valid delivery charge.';
  if (!Number.isFinite(input.taxPercentage) || input.taxPercentage < 0 || input.taxPercentage > 100) {
    return 'Tax percentage must be between 0 and 100.';
  }
  return null;
}

export async function updateSettings(input: SiteSettings): Promise<Result<void>> {
  await requireAdmin();

  const validationError = validateSettings(input);
  if (validationError) return { success: false, error: validationError };

  await dbConnect();
  await Settings.findOneAndUpdate(
    { key: 'site' },
    {
      $set: {
        websiteName: input.websiteName.trim(),
        contactEmail: input.contactEmail.trim(),
        supportNumber: input.supportNumber.trim(),
        currency: input.currency.trim(),
        deliveryCharges: input.deliveryCharges,
        taxPercentage: input.taxPercentage,
        updatedAt: new Date().toISOString(),
      },
    },
    { upsert: true },
  );

  return { success: true, data: undefined };
}
