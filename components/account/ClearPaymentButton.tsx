'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2 } from 'lucide-react';
import { clearPayment } from '@/actions/payment';

export default function ClearPaymentButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [removed, setRemoved] = useState(false);

  if (removed) return null;

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={() =>
        startTransition(async () => {
          const result = await clearPayment();
          if (!result.ok) {
            router.push('/signin?redirect=/account/payments');
            return;
          }
          setRemoved(true);
          router.refresh();
        })
      }
      className="flex flex-none items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-[12.5px] font-semibold text-slate-700 transition hover:border-rose-300 hover:text-rose-600 disabled:opacity-60"
    >
      <Trash2 className="h-3.5 w-3.5" />
      Remove
    </button>
  );
}
