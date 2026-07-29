'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, Loader2, MailCheck } from 'lucide-react';
import FloatingField from './FloatingField';
import { useAuth } from '@/hooks/useAuth';

const schema = z.object({
  email: z.string().min(1, 'Email is required').email('Please enter a valid email address'),
});

type FormData = z.infer<typeof schema>;

export default function ForgotPasswordForm() {
  const [resetLink, setResetLink] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState('');
  const { requestPasswordReset } = useAuth();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    const result = await requestPasswordReset(data.email);
    if (!result.success) {
      setError('email', { message: result.error });
      return;
    }

    setSubmittedEmail(data.email);
    setResetLink(`/reset-password?token=${result.data.resetToken}`);
  };

  if (resetLink) {
    return (
      <div className="py-2">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-50 ring-4 ring-green-100">
          <MailCheck className="h-7 w-7 text-green-500" strokeWidth={2} />
        </div>
        <h3 className="text-center text-[18px] font-semibold text-[#0F172A]">Check your email</h3>
        <p className="mt-1.5 text-center text-[14px] leading-6 text-[#475569]">
          We&apos;ve sent a password reset link to <span className="font-medium text-[#0F172A]">{submittedEmail}</span>.
          The link expires in 30 minutes.
        </p>

        {/* No real email backend — surface the simulated link so the flow stays testable. */}
        <div className="mt-6 rounded-xl border border-dashed border-[#D9E2EC] bg-[#F8FAFC] p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#94A3B8]">
            Demo mode — no email server configured
          </p>
          <Link
            href={resetLink}
            className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-[13px] font-medium text-[#2563EB] transition hover:border-blue-300"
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
        label="Email address"
        autoComplete="email"
        registration={register('email')}
        error={errors.email?.message}
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#2563EB] py-3.5 text-[15px] font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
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
