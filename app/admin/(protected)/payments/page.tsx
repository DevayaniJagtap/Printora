'use client';

import { useEffect, useState } from 'react';
import { getAdminPayments, type AdminPaymentListItem } from '@/actions/admin/payments';
import Pagination from '@/components/admin/Pagination';

const METHOD_LABELS: Record<AdminPaymentListItem['method'], string> = {
  upi: 'UPI',
  'credit-card': 'Credit Card',
  'debit-card': 'Debit Card',
  'net-banking': 'Net Banking',
  cod: 'Cash on Delivery',
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

const PAGE_SIZE = 20;

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState<AdminPaymentListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput);
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [searchInput]);

  function refresh() {
    setIsLoading(true);
    setLoadError(null);
    getAdminPayments({ search, page, pageSize: PAGE_SIZE })
      .then((result) => {
        setPayments(result.payments);
        setTotal(result.total);
      })
      .catch(() => setLoadError('Failed to load payments. Please try again.'))
      .finally(() => setIsLoading(false));
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- refetch on filter change needs a loading flag
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, page]);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Payments</h1>
        <p className="mt-1 text-sm text-gray-500">Saved checkout payment methods, by customer.</p>
      </div>

      <div className="mb-4">
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search by customer name or email…"
          className="w-full max-w-xs rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        />
      </div>

      {loadError && (
        <div className="mb-4 flex items-center justify-between rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">
          <span>{loadError}</span>
          <button type="button" onClick={refresh} className="font-semibold underline">
            Retry
          </button>
        </div>
      )}

      <div className="rounded-xl bg-white shadow">
        {isLoading ? (
          <p className="p-6 text-gray-500">Loading…</p>
        ) : loadError ? null : payments.length === 0 ? (
          <p className="p-6 text-gray-500">No saved payment methods found.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-gray-500">
                <th className="px-6 py-3 font-medium">Customer</th>
                <th className="px-6 py-3 font-medium">Email</th>
                <th className="px-6 py-3 font-medium">Method</th>
                <th className="px-6 py-3 font-medium">Detail</th>
                <th className="px-6 py-3 font-medium">Updated</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment.id} className="border-b last:border-0">
                  <td className="px-6 py-3 font-medium">{payment.customerName || 'Unknown'}</td>
                  <td className="px-6 py-3 text-gray-600">{payment.customerEmail}</td>
                  <td className="px-6 py-3">{METHOD_LABELS[payment.method]}</td>
                  <td className="px-6 py-3 text-gray-600">{payment.detail || '—'}</td>
                  <td className="px-6 py-3 text-gray-600">{formatDate(payment.updatedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <Pagination page={page} pageSize={PAGE_SIZE} total={total} onPageChange={setPage} />
      </div>
    </div>
  );
}
