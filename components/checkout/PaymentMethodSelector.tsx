'use client';

import { Banknote, CreditCard, Landmark, Smartphone } from 'lucide-react';
import type { PaymentMethodType } from '@/types/payment';

const METHODS: { key: PaymentMethodType; label: string; icon: typeof Smartphone }[] = [
  { key: 'upi', label: 'UPI', icon: Smartphone },
  { key: 'credit-card', label: 'Credit Card', icon: CreditCard },
  { key: 'debit-card', label: 'Debit Card', icon: CreditCard },
  { key: 'net-banking', label: 'Net Banking', icon: Landmark },
  { key: 'cod', label: 'Cash on Delivery', icon: Banknote },
];

export default function PaymentMethodSelector({
  selected,
  onSelect,
}: {
  selected: PaymentMethodType;
  onSelect: (method: PaymentMethodType) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {METHODS.map(({ key, label, icon: Icon }) => {
        const isActive = selected === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => onSelect(key)}
            aria-pressed={isActive}
            className={`flex flex-col items-center gap-2 rounded-2xl border p-4 text-center transition ${
              isActive
                ? 'border-blue-600 bg-blue-50/60 ring-1 ring-blue-600'
                : 'border-slate-200 bg-white hover:border-blue-300'
            }`}
          >
            <Icon className={`h-5 w-5 ${isActive ? 'text-blue-600' : 'text-slate-500'}`} />
            <span className={`text-[13px] font-semibold ${isActive ? 'text-blue-700' : 'text-slate-700'}`}>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
