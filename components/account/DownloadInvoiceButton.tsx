'use client';

import { Download } from 'lucide-react';
import { downloadInvoice } from '@/lib/invoice';
import type { Order } from '@/types/order';

export default function DownloadInvoiceButton({ order }: { order: Order }) {
  return (
    <button
      type="button"
      onClick={() => downloadInvoice(order)}
      className="flex flex-none items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-[12.5px] font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
    >
      <Download className="h-3.5 w-3.5" />
      Invoice
    </button>
  );
}
