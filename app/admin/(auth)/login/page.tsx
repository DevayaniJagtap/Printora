import type { Metadata } from 'next';
import AdminAuthCard from '@/components/admin/auth/AdminAuthCard';
import AdminLoginForm from '@/components/admin/auth/AdminLoginForm';

export const metadata: Metadata = {
  title: 'Admin Login — Printora',
  description: 'Sign in to the Printora admin dashboard.',
};

export default function AdminLoginPage() {
  return (
    <AdminAuthCard title="Welcome back" subtitle="Sign in to manage the Printora storefront.">
      <AdminLoginForm />
    </AdminAuthCard>
  );
}
