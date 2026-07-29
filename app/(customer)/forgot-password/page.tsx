import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import ForgotPasswordForm from '../../components/auth/ForgotPasswordForm';

export const metadata: Metadata = {
  title: 'Reset Password — Printora',
  description: 'Reset your Printora account password.',
};

export default function ForgotPasswordPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#F8FAFC] px-4 py-12">
      <div className="w-full max-w-[440px]">

        {/* Logo */}
        <Link href="/" className="mb-8 flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB] text-[13px] font-bold text-white shadow-sm">
            PR
          </div>
          <span className="text-[20px] font-bold tracking-tight text-[#0F172A]">Printora</span>
        </Link>

        <div className="rounded-[24px] bg-white p-8 shadow-[0_10px_40px_rgba(15,23,42,0.08)] sm:p-10">
          <h1 className="text-[26px] font-bold tracking-tight text-[#0F172A]">
            Reset your password
          </h1>
          <p className="mt-1.5 text-[14px] text-[#475569]">
            Enter your email and we&apos;ll send you a reset link.
          </p>

          <div className="mt-8">
            <ForgotPasswordForm />
          </div>

          <p className="mt-6 text-center text-[13px] text-[#475569]">
            Remembered your password?{' '}
            <Link
              href="/signin"
              className="font-semibold text-[#2563EB] underline-offset-2 transition hover:text-blue-700 hover:underline"
            >
              Back to Sign In
            </Link>
          </p>
        </div>

        <Link
          href="/signin"
          className="mt-6 flex items-center justify-center gap-1.5 text-[13px] text-[#475569] transition hover:text-[#2563EB]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Sign In
        </Link>
      </div>
    </div>
  );
}
