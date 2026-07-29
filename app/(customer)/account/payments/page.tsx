import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, CreditCard, Landmark, Smartphone, Truck } from 'lucide-react';
import { getCurrentUser } from '@/actions/user';
import { getPayment } from '@/actions/payment';
import ClearPaymentButton from '@/components/account/ClearPaymentButton';

const METHOD_META = {
  upi: { label: 'UPI', icon: Smartphone },
  'credit-card': { label: 'Credit Card', icon: CreditCard },
  'debit-card': { label: 'Debit Card', icon: CreditCard },
  'net-banking': { label: 'Net Banking', icon: Landmark },
  cod: { label: 'Cash on Delivery', icon: Truck },
} as const;

export default async function AccountPaymentsPage() {
  const currentUser = await getCurrentUser();
  if (!currentUser) redirect('/signin?redirect=/account/payments');

  const payment = await getPayment();
  const meta = payment ? METHOD_META[payment.method] : null;

  return (
    <main className="mx-auto w-full max-w-[640px] px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/account" className="mb-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-slate-600 hover:text-blue-700">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Your Account
      </Link>

      <h1 className="text-[26px] font-bold text-slate-900">Your Payments</h1>
      <p className="mt-1 text-[14px] text-slate-500">
        Printora keeps your payment method only for the checkout in progress — it&apos;s cleared once an order is placed.
      </p>

      <div className="mt-8">
        {payment && meta ? (
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-6">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <meta.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[15px] font-semibold text-slate-900">{meta.label}</p>
                {payment.cardNumberMasked && <p className="text-[13px] text-slate-500">{payment.cardNumberMasked}</p>}
                {payment.upiId && <p className="text-[13px] text-slate-500">{payment.upiId}</p>}
                {payment.bankName && <p className="text-[13px] text-slate-500">{payment.bankName}</p>}
              </div>
            </div>
            <ClearPaymentButton />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 py-16 text-center">
            <CreditCard className="h-10 w-10 text-slate-300" />
            <p className="mt-4 text-[15px] font-semibold text-slate-700">No saved payment method</p>
            <p className="mt-1.5 max-w-sm text-[13.5px] text-slate-500">
              You&apos;ll choose a payment method the next time you check out.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
