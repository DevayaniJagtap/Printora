'use client';

import { useEffect, useState } from 'react';
import { getActivityLog, type ActivityLogEntry } from '@/actions/admin/activity';
import Pagination from '@/components/admin/Pagination';

const ACTION_LABELS: Record<ActivityLogEntry['action'], string> = {
  product_added: 'Product added',
  product_edited: 'Product edited',
  product_deleted: 'Product deleted',
  order_status_updated: 'Order status updated',
  user_role_changed: 'User role changed',
};

const ACTION_STYLES: Record<ActivityLogEntry['action'], string> = {
  product_added: 'bg-green-100 text-green-700',
  product_edited: 'bg-blue-100 text-blue-700',
  product_deleted: 'bg-red-100 text-red-700',
  order_status_updated: 'bg-indigo-100 text-indigo-700',
  user_role_changed: 'bg-purple-100 text-purple-700',
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });
}

const PAGE_SIZE = 25;

export default function AdminActivityPage() {
  const [entries, setEntries] = useState<ActivityLogEntry[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  function refresh() {
    setIsLoading(true);
    setLoadError(null);
    getActivityLog({ page, pageSize: PAGE_SIZE })
      .then((result) => {
        setEntries(result.entries);
        setTotal(result.total);
      })
      .catch(() => setLoadError('Failed to load the activity log. Please try again.'))
      .finally(() => setIsLoading(false));
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- refetch on page change needs a loading flag
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Activity Log</h1>
        <p className="mt-1 text-sm text-gray-500">A record of product, order and user actions taken in the admin panel.</p>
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
        ) : loadError ? null : entries.length === 0 ? (
          <p className="p-6 text-gray-500">No activity recorded yet.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-gray-500">
                <th className="px-6 py-3 font-medium">Action</th>
                <th className="px-6 py-3 font-medium">Target</th>
                <th className="px-6 py-3 font-medium">Details</th>
                <th className="px-6 py-3 font-medium">Admin</th>
                <th className="px-6 py-3 font-medium">When</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry) => (
                <tr key={entry.id} className="border-b last:border-0">
                  <td className="px-6 py-3">
                    <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${ACTION_STYLES[entry.action]}`}>
                      {ACTION_LABELS[entry.action]}
                    </span>
                  </td>
                  <td className="px-6 py-3 font-medium">{entry.targetLabel}</td>
                  <td className="px-6 py-3 text-gray-600">{entry.details ?? '—'}</td>
                  <td className="px-6 py-3 text-gray-600">{entry.actorName}</td>
                  <td className="px-6 py-3 text-gray-600">{formatDate(entry.createdAt)}</td>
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
