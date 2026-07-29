import { redirect } from 'next/navigation';

/** /admin/dashboard is an alias for the dashboard home at /admin. */
export default function AdminDashboardAlias() {
  redirect('/admin');
}
