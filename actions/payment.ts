'use server';

import { dbConnect } from '@/lib/mongodb';
import { Payment as PaymentModel } from '@/models/Payment';
import { getSession, withAuth, type AuthGuarded } from '@/lib/session';
import { buildPaymentInfo } from '@/lib/payment';
import type { PaymentInfo, PaymentInput } from '@/types/payment';
import type { Result } from '@/types/result';

export async function getPayment(): Promise<PaymentInfo | null> {
  const session = await getSession();
  if (!session) return null;

  await dbConnect();
  const doc = await PaymentModel.findOne({ userId: session.userId });
  return doc ? JSON.parse(JSON.stringify(doc)) : null;
}

export async function savePayment(input: PaymentInput): Promise<AuthGuarded<Result<PaymentInfo>>> {
  const built = buildPaymentInfo(input);
  if (!built.success) return { ok: true, data: built };

  return withAuth(async (userId) => {
    await dbConnect();
    const doc = await PaymentModel.findOneAndUpdate(
      { userId },
      { $set: built.data },
      { returnDocument: 'after', upsert: true },
    );
    return { success: true, data: JSON.parse(JSON.stringify(doc)) };
  });
}

export async function clearPayment(): Promise<AuthGuarded<void>> {
  return withAuth(async (userId) => {
    await dbConnect();
    await PaymentModel.deleteOne({ userId });
  });
}
