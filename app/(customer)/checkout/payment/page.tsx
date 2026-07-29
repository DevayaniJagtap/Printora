'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, ChevronDown, ShieldCheck } from 'lucide-react';
import { useCheckout } from '@/hooks/useCheckout';
import PaymentMethodSelector from '@/components/checkout/PaymentMethodSelector';
import OrderSummary from '@/components/checkout/OrderSummary';
import type { PaymentMethodType } from '@/types/payment';

const BANKS = [
  'State Bank of India',
  'HDFC Bank',
  'ICICI Bank',
  'Axis Bank',
  'Punjab National Bank',
  'Kotak Mahindra Bank',
];

function formatCardNumber(value: string): string {
  return value.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export default function CheckoutPaymentPage() {
  const router = useRouter();
  const { isHydrated, selectedAddress, payment, setPayment } = useCheckout();

  const [method, setMethod] = useState<PaymentMethodType>(payment?.method ?? 'upi');
  const [cardHolder, setCardHolder] = useState(payment?.cardHolder ?? '');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState(payment?.expiry ?? '');
  const [cvv, setCvv] = useState('');
  const [upiId, setUpiId] = useState(payment?.upiId ?? '');
  const [bankName, setBankName] = useState(payment?.bankName ?? '');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Skip straight back to Address if the user jumps ahead without one selected.
  useEffect(() => {
    if (isHydrated && !selectedAddress) {
      router.replace('/checkout/address');
    }
  }, [isHydrated, selectedAddress, router]);

  if (!isHydrated || !selectedAddress) return null;

  async function handleContinue() {
    setError(null);
    setIsSubmitting(true);
    const result = await setPayment({ method, cardHolder, cardNumber, expiry, cvv, upiId, bankName });
    setIsSubmitting(false);
    if (!result.success) {
      setError(result.error);
      return;
    }
    router.push('/checkout/review');
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_380px]">
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-[26px] font-bold text-slate-900">Payment</h1>
          <p className="mt-1 text-[14px] text-slate-500">Choose how you&apos;d like to pay. No payment is actually processed in this demo.</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-6">
          <PaymentMethodSelector selected={method} onSelect={setMethod} />

          {(method === 'credit-card' || method === 'debit-card') && (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="cardHolder" className="mb-1.5 block text-[13px] font-semibold text-slate-700">Card Holder</label>
                <input
                  id="cardHolder"
                  type="text"
                  value={cardHolder}
                  onChange={(e) => setCardHolder(e.target.value)}
                  placeholder="Name on card"
                  autoComplete="cc-name"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-[14px] text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="cardNumber" className="mb-1.5 block text-[13px] font-semibold text-slate-700">Card Number</label>
                <input
                  id="cardNumber"
                  type="text"
                  inputMode="numeric"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                  placeholder="1234 5678 9012 3456"
                  autoComplete="cc-number"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-[14px] text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>
              <div>
                <label htmlFor="expiry" className="mb-1.5 block text-[13px] font-semibold text-slate-700">Expiry (MM/YY)</label>
                <input
                  id="expiry"
                  type="text"
                  inputMode="numeric"
                  value={expiry}
                  onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                  placeholder="MM/YY"
                  autoComplete="cc-exp"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-[14px] text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>
              <div>
                <label htmlFor="cvv" className="mb-1.5 block text-[13px] font-semibold text-slate-700">CVV</label>
                <input
                  id="cvv"
                  type="password"
                  inputMode="numeric"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder="•••"
                  autoComplete="cc-csc"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-[14px] text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>
          )}

          {method === 'upi' && (
            <div className="mt-6">
              <label htmlFor="upiId" className="mb-1.5 block text-[13px] font-semibold text-slate-700">UPI ID</label>
              <input
                id="upiId"
                type="text"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder="yourname@bank"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-[14px] text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>
          )}

          {method === 'net-banking' && (
            <div className="mt-6">
              <label htmlFor="bankName" className="mb-1.5 block text-[13px] font-semibold text-slate-700">Select Bank</label>
              <div className="relative">
                <select
                  id="bankName"
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 pr-10 text-[14px] text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                >
                  <option value="">Choose your bank…</option>
                  {BANKS.map((bank) => (
                    <option key={bank} value={bank}>{bank}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>
            </div>
          )}

          {method === 'cod' && (
            <div className="mt-6 flex items-start gap-3 rounded-xl bg-slate-50 px-4 py-3.5 text-[13.5px] text-slate-600">
              <ShieldCheck className="mt-0.5 h-4 w-4 flex-none text-blue-600" />
              Pay in cash when your order is delivered. No card or bank details needed.
            </div>
          )}

          {error && (
            <p className="mt-4 flex items-center gap-1.5 text-[13px] text-red-600">
              <AlertCircle className="h-3.5 w-3.5 flex-none" />
              {error}
            </p>
          )}
        </div>
      </div>

      <div className="lg:sticky lg:top-24 lg:self-start">
        <OrderSummary
          hideItems
          actionLabel="Continue to Review"
          onAction={handleContinue}
          isSubmitting={isSubmitting}
        />
      </div>
    </div>
  );
}
