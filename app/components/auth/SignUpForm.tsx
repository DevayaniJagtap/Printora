'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertCircle, Check, Eye, EyeOff, Loader2 } from 'lucide-react';
import SocialLogin from './SocialLogin';
import FloatingField from './FloatingField';
import MobileNumberField from '@/components/shared/MobileNumberField';
import { mobileNumberSchema } from '@/lib/validators';
import { useAuth } from '@/hooks/useAuth';

type SocialProvider = 'google' | 'microsoft' | 'apple';

const schema = z
  .object({
    firstName: z.string().min(1, 'First name is required'),
    lastName: z.string().min(1, 'Last name is required'),
    email: z.string().min(1, 'Email is required').email('Please enter a valid email address'),
    mobile: mobileNumberSchema,
    password: z.string().min(1, 'Password is required').min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type FormData = z.infer<typeof schema>;

export default function SignUpForm({ enabledProviders }: { enabledProviders: Record<SocialProvider, boolean> }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const router = useRouter();
  const { signUp } = useAuth();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setServerError(null);

    const result = await signUp(data);
    if (!result.success) {
      if (result.error.toLowerCase().includes('email')) {
        setError('email', { message: result.error });
      } else {
        setServerError(result.error);
      }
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
        <h3 className="text-[18px] font-semibold text-[#0F172A]">Account created</h3>
        <p className="mt-1.5 text-[14px] text-[#475569]">Redirecting you to sign in…</p>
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
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FloatingField
            id="firstName"
            type="text"
            label="First name"
            autoComplete="given-name"
            registration={register('firstName')}
            error={errors.firstName?.message}
          />
          <FloatingField
            id="lastName"
            type="text"
            label="Last name"
            autoComplete="family-name"
            registration={register('lastName')}
            error={errors.lastName?.message}
          />
        </div>

        <FloatingField
          id="email"
          type="email"
          label="Email address"
          autoComplete="email"
          registration={register('email')}
          error={errors.email?.message}
        />

        <MobileNumberField id="mobile" label="Mobile number" registration={register('mobile')} error={errors.mobile?.message} />

        <FloatingField
          id="password"
          type={showPassword ? 'text' : 'password'}
          label="Password"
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
          label="Confirm password"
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
          disabled={isSubmitting}
          className="mt-1 flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#2563EB] py-3.5 text-[15px] font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Creating account…
            </>
          ) : (
            'Create Account'
          )}
        </button>
      </form>
    </>
  );
}
