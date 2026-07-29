'use server';

import { dbConnect } from '@/lib/mongodb';
import { Checkout } from '@/models/Checkout';
import { getSession, withAuth, type AuthGuarded } from '@/lib/session';
import { getCoupon } from '@/lib/checkout';
import type { CheckoutState } from '@/types/checkout';

export async function getCheckoutState(): Promise<CheckoutState | null> {
  const session = await getSession();
  if (!session) return null;

  await dbConnect();
  const doc = await Checkout.findOne({ userId: session.userId });
  return doc ? JSON.parse(JSON.stringify(doc)) : null;
}

export async function saveCheckoutState(
  state: Pick<CheckoutState, 'couponCode' | 'giftNote' | 'selectedAddressId'>,
): Promise<AuthGuarded<CheckoutState>> {
  return withAuth(async (userId) => {
    await dbConnect();
    const doc = await Checkout.findOneAndUpdate(
      { userId },
      { $set: { ...state, updatedAt: new Date().toISOString() } },
      { returnDocument: 'after', upsert: true },
    );
    return JSON.parse(JSON.stringify(doc));
  });
}

export async function clearCheckoutState(): Promise<AuthGuarded<void>> {
  return withAuth(async (userId) => {
    await dbConnect();
    await Checkout.deleteOne({ userId });
  });
}

export async function validateCoupon(code: string): Promise<{ valid: boolean; label?: string }> {
  const coupon = getCoupon(code);
  return coupon ? { valid: true, label: coupon.label } : { valid: false };
}
