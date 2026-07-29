'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertCircle, AlertTriangle, Check, Eye, EyeOff, Loader2 } from 'lucide-react';
import FloatingField from './FloatingField';
import { useAuth } from '@/hooks/useAuth';
import { validateResetToken } from '@/actions/user';

const schema = z
  .object({
    password: z.string().min(1, 'Password is required').min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type FormData = z.infer<typeof schema>;

export default function ResetPasswordForm() {
  const [token, setToken] = useState<string | null>(null);
  const [tokenError, setTokenError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const router = useRouter();
  const { completePasswordReset } = useAuth();

  // Read the token from the URL client-side (avoids a useSearchParams/Suspense
  // boundary requirement) and validate it up front so a dead link shows an
  // error immediately instead of after the user fills the form.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get('token');
    if (!t) {
      setTokenError('This reset link is missing a token. Please request a new one.');
      return;
    }
    validateResetToken(t).then((result) => {
      if (!result.success) {
        setTokenError(result.error);
        return;
      }
      setToken(t);
    });
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    if (!token) return;
    setServerError(null);

    const result = await completePasswordReset(token, data.password, data.confirmPassword);
    if (!result.success) {
      setServerError(result.error);
      return;
    }

    setSuccess(true);
    setTimeout(() => router.push('/signin'), 1200);
  };

  if (success) {
    return (
      <div className="py-6 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-50 ring-4 ring-green-100">
          <Check className="h-7 w-7 text-green-500" strokeWidth={2.5} />
        </div>
        <h3 className="text-[18px] font-semibold text-[#0F172A]">Password reset successful</h3>
        <p className="mt-1.5 text-[14px] text-[#475569]">Redirecting you to sign in…</p>
      </div>
    );
  }

  if (tokenError) {
    return (
      <div className="py-2 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-amber-50 ring-4 ring-amber-100">
          <AlertTriangle className="h-7 w-7 text-amber-500" strokeWidth={2} />
        </div>
        <h3 className="text-[18px] font-semibold text-[#0F172A]">Link no longer valid</h3>
        <p className="mt-1.5 text-[14px] leading-6 text-[#475569]">{tokenError}</p>
        <Link
          href="/forgot-password"
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#2563EB] px-5 py-3 text-[14px] font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          Request a new link
        </Link>
      </div>
    );
  }

  return (
    <>
      {serverError && (
        <div
          role="alert"
          className="mb-5 flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-700"
        >
          <AlertCircle className="h-4 w-4 flex-none text-red-500" />
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <FloatingField
          id="password"
          type={showPassword ? 'text' : 'password'}
          label="New password"
          autoComplete="new-password"
          registration={register('password')}
          error={errors.password?.message}
          suffix={
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="rounded p-0.5 text-[#94A3B8] transition hover:text-[#475569] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          }
        />

        <FloatingField
          id="confirmPassword"
          type={showConfirmPassword ? 'text' : 'password'}
          label="Confirm new password"
          autoComplete="new-password"
          registration={register('confirmPassword')}
          error={errors.confirmPassword?.message}
          suffix={
            <button
              type="button"
              onClick={() => setShowConfirmPassword((v) => !v)}
              aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
              className="rounded p-0.5 text-[#94A3B8] transition hover:text-[#475569] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30"
            >
              {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          }
        />

        <button
          type="submit"
          disabled={isSubmitting || !token}
          className="mt-1 flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#2563EB] py-3.5 text-[15px] font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Resetting password…
            </>
          ) : (
            'Reset Password'
          )}
        </button>
      </form>
    </>
  );
}
