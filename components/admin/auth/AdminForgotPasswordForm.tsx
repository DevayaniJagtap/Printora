'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, Loader2, MailCheck } from 'lucide-react';
import FloatingField from '@/app/components/auth/FloatingField';
import { adminRequestPasswordReset } from '@/actions/admin/auth';

const schema = z.object({
  email: z.string().min(1, 'Email is required').email('Please enter a valid email address'),
});

type FormData = z.infer<typeof schema>;

export default function AdminForgotPasswordForm() {
  const [resetLink, setResetLink] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState('');

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    const result = await adminRequestPasswordReset(data.email);
    if (!result.success) {
      setError('email', { message: result.error });
      return;
    }

    setSubmittedEmail(data.email);
    setResetLink(`/admin/reset-password?token=${result.data.resetToken}`);
  };

  if (resetLink) {
    return (
      <div className="py-2">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-500/10 ring-4 ring-green-500/10">
          <MailCheck className="h-7 w-7 text-green-400" strokeWidth={2} />
        </div>
        <h3 className="text-center text-[16px] font-semibold text-white">Check your email</h3>
        <p className="mt-1.5 text-center text-[13px] leading-6 text-slate-400">
          We&apos;ve sent a password reset link to <span className="font-medium text-slate-200">{submittedEmail}</span>.
          The link expires in 30 minutes.
        </p>

        <div className="mt-6 rounded-xl border border-dashed border-white/15 bg-white/5 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500">
            Demo mode — no email server configured
          </p>
          <Link
            href={resetLink}
            className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#0B1220] px-3.5 py-2.5 text-[13px] font-medium text-blue-400 transition hover:border-blue-500/40"
          >
            Continue to reset your password
            <ArrowRight className="h-3.5 w-3.5 flex-none" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <FloatingField
        id="email"
        type="email"
        label="Admin email address"
        autoComplete="email"
        registration={register('email')}
        error={errors.email?.message}
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-blue-600 py-3.5 text-[15px] font-semibold text-white shadow-lg shadow-blue-900/30 transition hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#111827] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending reset link…
          </>
        ) : (
          'Send Reset Link'
        )}
      </button>
    </form>
  );
}
