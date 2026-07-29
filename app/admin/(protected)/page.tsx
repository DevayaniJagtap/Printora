import Link from 'next/link';
import { Package, ShoppingCart, Users, Settings, FolderTree, BarChart3 } from 'lucide-react';
import { getDashboardStats } from '@/actions/admin/dashboard';

const quickActions = [
  { label: 'Add Product', href: '/admin/products/new', icon: Package },
  { label: 'View Orders', href: '/admin/orders', icon: ShoppingCart },
  { label: 'Manage Customers', href: '/admin/users', icon: Users },
  { label: 'Categories', href: '/admin/categories', icon: FolderTree },
  { label: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
  { label: 'Settings', href: '/admin/settings', icon: Settings },
];

function formatMoney(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default async function AdminDashboard() {
  const stats = await getDashboardStats();

  const tiles = [
    { label: 'Total Revenue', value: formatMoney(stats.totalRevenue) },
    { label: 'Total Products', value: stats.totalProducts.toLocaleString('en-IN') },
    { label: 'Active Products', value: stats.activeProducts.toLocaleString('en-IN') },
    { label: 'Total Orders', value: stats.totalOrders.toLocaleString('en-IN') },
    { label: 'Pending Orders', value: stats.pendingOrders.toLocaleString('en-IN') },
    { label: 'Delivered Orders', value: stats.deliveredOrders.toLocaleString('en-IN') },
    { label: 'Cancelled Orders', value: stats.cancelledOrders.toLocaleString('en-IN') },
    { label: 'Total Users', value: stats.totalUsers.toLocaleString('en-IN') },
    { label: 'Total Admins', value: stats.totalAdmins.toLocaleString('en-IN') },
    { label: 'Total Payments', value: stats.totalPayments.toLocaleString('en-IN') },
  ];

  const maxMonthlyRevenue = Math.max(1, ...stats.monthlySales.map((m) => m.revenue));

  return (
    <div>
      <h1 className="text-[26px] font-bold tracking-tight text-[#0F172A] mb-8">Dashboard</h1>

      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
        {tiles.map((tile) => (
          <div key={tile.label} className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
            <h2 className="text-[13px] font-medium text-[#64748B]">{tile.label}</h2>
            <p className="text-2xl font-bold mt-2 text-[#0F172A]">{tile.value}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mt-8 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
        <h2 className="text-[15px] font-bold text-[#0F172A] mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {quickActions.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex flex-col items-center gap-2 rounded-xl border border-[#E2E8F0] px-3 py-4 text-center transition hover:border-blue-300 hover:bg-blue-50"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <Icon className="h-4.5 w-4.5" />
              </span>
              <span className="text-[12px] font-semibold text-[#0F172A]">{label}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
          <div className="border-b border-[#F1F5F9] p-6">
            <h2 className="text-[15px] font-bold text-[#0F172A]">Monthly Sales</h2>
          </div>
          <div className="flex flex-col gap-3 p-6">
            {stats.monthlySales.map((m) => (
              <div key={m.month} className="flex items-center gap-3 text-sm">
                <span className="w-20 flex-none text-gray-500">{m.month}</span>
                <div className="h-4 flex-1 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-blue-500"
                    style={{ width: `${Math.round((m.revenue / maxMonthlyRevenue) * 100)}%` }}
                  />
                </div>
                <span className="w-28 flex-none text-right font-medium">{formatMoney(m.revenue)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
          <div className="border-b border-[#F1F5F9] p-6">
            <h2 className="text-[15px] font-bold text-[#0F172A]">Top Selling Products</h2>
          </div>
          {stats.topProducts.length === 0 ? (
            <p className="p-6 text-gray-500">No sales yet.</p>
          ) : (
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b text-gray-500">
                  <th className="px-6 py-3 font-medium">Product</th>
                  <th className="px-6 py-3 font-medium text-right">Units Sold</th>
                </tr>
              </thead>
              <tbody>
                {stats.topProducts.map((p) => (
                  <tr key={p.productId} className="border-b last:border-0">
                    <td className="px-6 py-3 font-medium">{p.productName}</td>
                    <td className="px-6 py-3 text-right">{p.quantitySold.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
          <div className="border-b border-[#F1F5F9] p-6">
            <h2 className="text-[15px] font-bold text-[#0F172A]">Recent Orders</h2>
          </div>

          {stats.recentOrders.length === 0 ? (
            <p className="p-6 text-gray-500">No orders yet.</p>
          ) : (
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b text-gray-500">
                  <th className="px-6 py-3 font-medium">Order ID</th>
                  <th className="px-6 py-3 font-medium">Customer</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentOrders.map((order) => (
                  <tr key={order.orderId} className="border-b last:border-0">
                    <td className="px-6 py-4 font-medium">{order.orderId}</td>
                    <td className="px-6 py-4">
                      <div>{order.customerName}</div>
                      <div className="text-xs text-gray-400">{order.customerEmail}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold capitalize text-blue-700">
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-semibold">{formatMoney(order.grandTotal)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
          <div className="border-b border-[#F1F5F9] p-6">
            <h2 className="text-[15px] font-bold text-[#0F172A]">Recent Users</h2>
          </div>

          {stats.recentUsers.length === 0 ? (
            <p className="p-6 text-gray-500">No users yet.</p>
          ) : (
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b text-gray-500">
                  <th className="px-6 py-3 font-medium">Name</th>
                  <th className="px-6 py-3 font-medium">Email</th>
                  <th className="px-6 py-3 font-medium text-right">Joined</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentUsers.map((user) => (
                  <tr key={user.id} className="border-b last:border-0">
                    <td className="px-6 py-4 font-medium">{user.name || 'Unnamed'}</td>
                    <td className="px-6 py-4 text-gray-600">{user.email}</td>
                    <td className="px-6 py-4 text-right text-gray-600">{formatDate(user.joinedDate)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
