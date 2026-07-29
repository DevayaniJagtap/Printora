import type { Metadata } from 'next';
import Link from 'next/link';
import AdminAuthCard from '@/components/admin/auth/AdminAuthCard';
import AdminRegisterGate from '@/components/admin/auth/AdminRegisterGate';

export const metadata: Metadata = {
  title: 'Admin Registration — Printora',
  description: 'Create the Printora administrator account.',
};

export default function AdminRegisterPage() {
  return (
    <AdminAuthCard
      title="Create administrator account"
      subtitle="This is a one-time setup — only one admin account can exist."
      footer={
        <>
          Already have an account?{' '}
          <Link href="/admin/login" className="font-semibold text-blue-400 underline-offset-2 hover:text-blue-300 hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <AdminRegisterGate />
    </AdminAuthCard>
  );
}
