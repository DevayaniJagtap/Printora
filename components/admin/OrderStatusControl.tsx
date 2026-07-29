'use client';

import { useState } from 'react';
import type { OrderStatus } from '@/models/Order';
import type { Result } from '@/types/result';
import { ORDER_STATUS_OPTIONS } from '@/lib/order-status-options';

export default function OrderStatusControl({
  initialStatus,
  updateStatus,
}: {
  initialStatus: OrderStatus;
  updateStatus: (status: OrderStatus) => Promise<Result<void>>;
}) {
  const [status, setStatus] = useState(initialStatus);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  async function handleChange(next: OrderStatus) {
    const previous = status;
    setStatus(next);
    setError(null);
    setSaved(false);
    setIsSubmitting(true);

    const result = await updateStatus(next);

    setIsSubmitting(false);
    if (!result.success) {
      setStatus(previous);
      setError(result.error);
      return;
    }
    setSaved(true);
  }

  return (
    <div className="flex items-center gap-3">
      <select
        value={status}
        onChange={(e) => handleChange(e.target.value as OrderStatus)}
        disabled={isSubmitting}
        className="rounded-md border border-gray-300 px-3 py-2 text-sm font-medium capitalize outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 disabled:opacity-60"
      >
        {ORDER_STATUS_OPTIONS.map((s) => (
          <option key={s} value={s}>
            {s[0].toUpperCase() + s.slice(1)}
          </option>
        ))}
      </select>
      {isSubmitting && <span className="text-sm text-gray-500">Saving…</span>}
      {!isSubmitting && saved && <span className="text-sm text-green-600">Saved</span>}
      {!isSubmitting && error && <span className="text-sm text-red-600">{error}</span>}
    </div>
  );
}
