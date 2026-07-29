import type { Metadata } from 'next';
import Link from 'next/link';
import AdminAuthCard from '@/components/admin/auth/AdminAuthCard';
import AdminForgotPasswordForm from '@/components/admin/auth/AdminForgotPasswordForm';

export const metadata: Metadata = {
  title: 'Reset Admin Password — Printora',
  description: 'Reset your Printora administrator password.',
};

export default function AdminForgotPasswordPage() {
  return (
    <AdminAuthCard
      title="Reset admin password"
      subtitle="Enter your admin email and we'll send you a reset link."
      footer={
        <Link href="/admin/login" className="font-semibold text-blue-400 underline-offset-2 hover:text-blue-300 hover:underline">
          Back to Login
        </Link>
      }
    >
      <AdminForgotPasswordForm />
    </AdminAuthCard>
  );
}
