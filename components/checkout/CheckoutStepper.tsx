'use client';

import { usePathname } from 'next/navigation';
import { Check } from 'lucide-react';

const STEPS = [
  { key: 'checkout', label: 'Checkout', path: '/checkout' },
  { key: 'address', label: 'Address', path: '/checkout/address' },
  { key: 'payment', label: 'Payment', path: '/checkout/payment' },
  { key: 'review', label: 'Review', path: '/checkout/review' },
] as const;

export default function CheckoutStepper() {
  const pathname = usePathname();
  const activeIndex = Math.max(
    STEPS.findIndex((s) => pathname === s.path),
    0,
  );

  return (
    <ol className="mb-8 flex w-full items-center">
      {STEPS.map((step, i) => {
        const isComplete = i < activeIndex;
        const isActive = i === activeIndex;
        return (
          <li key={step.key} className="flex flex-1 items-center last:flex-none">
            <div className="flex items-center gap-2.5">
              <span
                className={`flex h-8 w-8 flex-none items-center justify-center rounded-full text-[13px] font-bold transition ${
                  isComplete
                    ? 'bg-[#2563EB] text-white'
                    : isActive
                      ? 'border-2 border-[#2563EB] bg-white text-[#2563EB]'
                      : 'border-2 border-slate-200 bg-white text-slate-400'
                }`}
              >
                {isComplete ? <Check className="h-4 w-4" /> : i + 1}
              </span>
              <span
                className={`hidden text-[14px] font-semibold sm:inline ${
                  isActive ? 'text-slate-900' : isComplete ? 'text-slate-700' : 'text-slate-400'
                }`}
              >
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <span className={`mx-3 h-[2px] flex-1 rounded-full ${isComplete ? 'bg-[#2563EB]' : 'bg-slate-200'}`} />
            )}
          </li>
        );
      })}
    </ol>
  );
}
