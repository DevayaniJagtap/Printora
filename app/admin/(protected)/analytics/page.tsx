import { getAnalytics } from '@/actions/admin/analytics';

function formatMoney(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export default async function AdminAnalyticsPage() {
  const data = await getAnalytics();
  const maxStatusCount = Math.max(1, ...data.ordersByStatus.map((s) => s.count));
  const maxCategoryCount = Math.max(1, ...data.productsByCategory.map((c) => c.count));

  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold">Analytics</h1>

      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
        {[
          { label: 'Total Revenue', value: formatMoney(data.revenue.totalRevenue) },
          { label: 'This Month', value: formatMoney(data.revenue.thisMonthRevenue) },
          { label: 'Avg Order Value', value: formatMoney(data.revenue.averageOrderValue) },
          { label: 'Paid Revenue', value: formatMoney(data.revenue.paidRevenue) },
          { label: 'Pending Revenue', value: formatMoney(data.revenue.pendingRevenue) },
        ].map((tile) => (
          <div key={tile.label} className="rounded-xl bg-white p-6 shadow">
            <h2 className="text-gray-500">{tile.label}</h2>
            <p className="mt-2 text-3xl font-bold">{tile.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl bg-white shadow">
          <div className="border-b p-6">
            <h2 className="text-xl font-bold">Orders by Status</h2>
          </div>
          <div className="flex flex-col gap-3 p-6">
            {data.ordersByStatus.map((s) => (
              <div key={s.status} className="flex items-center gap-3 text-sm">
                <span className="w-24 flex-none capitalize text-gray-500">{s.status}</span>
                <div className="h-4 flex-1 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-indigo-500"
                    style={{ width: `${Math.round((s.count / maxStatusCount) * 100)}%` }}
                  />
                </div>
                <span className="w-10 flex-none text-right font-medium">{s.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-white shadow">
          <div className="border-b p-6">
            <h2 className="text-xl font-bold">Product Count by Category</h2>
          </div>
          <div className="flex max-h-80 flex-col gap-3 overflow-y-auto p-6">
            {data.productsByCategory.map((c) => (
              <div key={c.categorySlug} className="flex items-center gap-3 text-sm">
                <span className="w-36 flex-none truncate text-gray-500">{c.categoryLabel}</span>
                <div className="h-4 flex-1 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-green-500"
                    style={{ width: `${Math.round((c.count / maxCategoryCount) * 100)}%` }}
                  />
                </div>
                <span className="w-10 flex-none text-right font-medium">{c.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
