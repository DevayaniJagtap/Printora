import type { Metadata } from 'next';
import AdminAuthCard from '@/components/admin/auth/AdminAuthCard';
import AdminResetPasswordForm from '@/components/admin/auth/AdminResetPasswordForm';

export const metadata: Metadata = {
  title: 'Set New Admin Password — Printora',
  description: 'Choose a new password for your Printora administrator account.',
};

export default function AdminResetPasswordPage() {
  return (
    <AdminAuthCard title="Set a new password" subtitle="Choose a new password for your admin account.">
      <AdminResetPasswordForm />
    </AdminAuthCard>
  );
}
