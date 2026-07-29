import type { Metadata } from 'next';
import type React from 'react';
import { getProfile } from '@/actions/user';
import { getNotifications } from '@/actions/admin/notifications';
import AdminSidebar from '@/components/admin/layout/AdminSidebar';
import AdminTopbar from '@/components/admin/layout/AdminTopbar';

export const metadata: Metadata = {
  title: 'Admin Dashboard — Printora',
  description: 'Printora administration dashboard.',
};

/**
 * Chrome for every protected /admin/* page: dark sidebar + top bar.
 * proxy.ts already redirects unauthenticated/non-admin visitors to
 * /admin/login before any request reaches this layout.
 */
export default async function AdminProtectedLayout({ children }: { children: React.ReactNode }) {
  const [profileResult, notifications] = await Promise.all([getProfile(), getNotifications()]);

  const adminName = profileResult.ok ? `${profileResult.data.firstName} ${profileResult.data.lastName}`.trim() : 'Admin';
  const adminEmail = profileResult.ok ? profileResult.data.email : '';
  const notificationCount =
    notifications.newOrders.length + notifications.outOfStockProducts.length + notifications.pendingPayments.length;

  return (
    <div className="flex min-h-screen w-full bg-[#F1F5F9]">
      <AdminSidebar />
      <div className="flex min-h-screen flex-1 flex-col">
        <AdminTopbar adminName={adminName} adminEmail={adminEmail} notificationCount={notificationCount} />
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
