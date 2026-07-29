import type { OrderPaymentStatus } from '@/models/Order';

const STYLES: Record<OrderPaymentStatus, string> = {
  pending: 'bg-amber-100 text-amber-700',
  paid: 'bg-green-100 text-green-700',
  failed: 'bg-red-100 text-red-700',
  refunded: 'bg-slate-100 text-slate-700',
};

export default function PaymentStatusBadge({ status }: { status: OrderPaymentStatus }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${STYLES[status]}`}>
      {status}
    </span>
  );
}
