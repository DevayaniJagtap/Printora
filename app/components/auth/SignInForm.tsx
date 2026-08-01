'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { AlertCircle, Check, Eye, EyeOff, Loader2 } from 'lucide-react';
import SocialLogin from './SocialLogin';
import FloatingField from './FloatingField';
import { useAuth } from '@/hooks/useAuth';

type SocialProvider = 'google' | 'microsoft' | 'apple';

const OAUTH_ERROR_MESSAGES: Record<string, string> = {
  OAuthNoEmail: 'Your account did not share an email address, so we could not sign you in. Please try a different sign-in method.',
  OAuthEmailNotVerified: 'That email address is not verified with the provider you used. Please try a different sign-in method.',
  AccountDisabled: 'This account has been disabled. Please contact support.',
  OAuthAccountNotLinked: 'That email is already used by a different sign-in method. Please sign in the way you originally created your account.',
  AccessDenied: 'Access was denied. Please try again.',
  Configuration: 'This sign-in method is not configured correctly. Please try a different one.',
};

function oauthErrorMessage(code: string): string {
  return OAUTH_ERROR_MESSAGES[code] ?? 'Something went wrong signing you in. Please try again.';
}

const schema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(8, 'Password must be at least 8 characters'),
  rememberMe: z.boolean().optional(),
});

type FormData = z.infer<typeof schema>;

export default function SignInForm({ enabledProviders }: { enabledProviders: Record<SocialProvider, boolean> }) {
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const router = useRouter();
  const { signIn } = useAuth();

  // Surfaces failures NextAuth redirects back here with after an OAuth
  // attempt (e.g. /signin?error=AccessDenied) — read once on mount, same
  // as the ?redirect= convention used elsewhere on this form.
  useEffect(() => {
    const errorCode = new URLSearchParams(window.location.search).get('error');
    if (errorCode) setServerError(oauthErrorMessage(errorCode));
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { rememberMe: false },
  });

  const onSubmit = async (data: FormData) => {
    setServerError(null);

    const result = await signIn({ email: data.email, password: data.password });
    if (!result.success) {
      setServerError(result.error);
      return;
    }

    setSuccess(true);

    // Read the redirect target from the URL client-side (avoids a
    // useSearchParams/Suspense boundary requirement — same approach as
    // ResetPasswordForm). Only internal paths are followed, guarding
    // against an open redirect via a crafted ?redirect= value.
    const redirectParam = new URLSearchParams(window.location.search).get('redirect');
    const destination = redirectParam && redirectParam.startsWith('/') && !redirectParam.startsWith('//') ? redirectParam : '/';
    setTimeout(() => router.push(destination), 900);
  };

  if (success) {
    return (
      <div className="py-6 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-50 ring-4 ring-green-100">
          <Check className="h-7 w-7 text-green-500" strokeWidth={2.5} />
        </div>
        <h3 className="text-[18px] font-semibold text-[#0F172A]">Signed in successfully</h3>
        <p className="mt-1.5 text-[14px] text-[#475569]">Redirecting you to the home page…</p>
      </div>
    );
  }

  return (
    <>
      <SocialLogin enabledProviders={enabledProviders} />

      {/* Divider */}
      <div className="my-5 flex items-center gap-4">
        <div className="h-px flex-1 bg-[#E2E8F0]" />
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#94A3B8]">
          or
        </span>
        <div className="h-px flex-1 bg-[#E2E8F0]" />
      </div>

      {/* Server error banner */}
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

        {/* Email */}
        <FloatingField
          id="email"
          type="email"
          label="Email address"
          autoComplete="email"
          registration={register('email')}
          error={errors.email?.message}
        />

        {/* Password */}
        <FloatingField
          id="password"
          type={showPassword ? 'text' : 'password'}
          label="Password"
          autoComplete="current-password"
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

        {/* Remember me + Forgot */}
        <div className="flex items-center justify-between">
          <label className="flex cursor-pointer select-none items-center gap-2">
            <input
              {...register('rememberMe')}
              type="checkbox"
              className="h-4 w-4 cursor-pointer rounded border-[#D1D5DB] accent-[#2563EB]"
            />
            <span className="text-[13px] text-[#475569]">Remember me</span>
          </label>
          <Link
            href="/forgot-password"
            className="text-[13px] font-medium text-[#2563EB] transition hover:text-blue-700 hover:underline focus:outline-none focus:underline"
          >
            Forgot password?
          </Link>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-1 flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#2563EB] py-3.5 text-[15px] font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Signing in…
            </>
          ) : (
            'Sign In'
          )}
        </button>
      </form>
    </>
  );
}
