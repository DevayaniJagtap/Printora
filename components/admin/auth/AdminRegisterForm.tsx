'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertCircle, Check, Eye, EyeOff, Loader2 } from 'lucide-react';
import FloatingField from '@/app/components/auth/FloatingField';
import { adminSignUp } from '@/actions/admin/auth';

const schema = z
  .object({
    fullName: z.string().min(1, 'Full name is required'),
    email: z.string().min(1, 'Email is required').email('Please enter a valid email address'),
    username: z.string().min(1, 'Username is required'),
    password: z.string().min(1, 'Password is required').min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type FormData = z.infer<typeof schema>;

export default function AdminRegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setServerError(null);

    const result = await adminSignUp(data);
    if (!result.success) {
      setServerError(result.error);
      return;
    }

    setSuccess(true);
    setTimeout(() => router.push('/admin/login'), 1200);
  };

  if (success) {
    return (
      <div className="py-4 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-500/10 ring-4 ring-green-500/10">
          <Check className="h-7 w-7 text-green-400" strokeWidth={2.5} />
        </div>
        <h3 className="text-[16px] font-semibold text-white">Administrator account created</h3>
        <p className="mt-1.5 text-[13px] text-slate-400">Redirecting you to login…</p>
      </div>
    );
  }

  return (
    <>
      {serverError && (
        <div
          role="alert"
          className="mb-5 flex items-center gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-[13px] text-red-300"
        >
          <AlertCircle className="h-4 w-4 flex-none text-red-400" />
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <FloatingField
          id="fullName"
          type="text"
          label="Full name"
          autoComplete="name"
          registration={register('fullName')}
          error={errors.fullName?.message}
        />

        <FloatingField
          id="email"
          type="email"
          label="Email address"
          autoComplete="email"
          registration={register('email')}
          error={errors.email?.message}
        />

        <FloatingField
          id="username"
          type="text"
          label="Username"
          autoComplete="username"
          registration={register('username')}
          error={errors.username?.message}
        />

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
          className="mt-1 flex w-full items-center justify-center gap-2.5 rounded-xl bg-blue-600 py-3.5 text-[15px] font-semibold text-white shadow-lg shadow-blue-900/30 transition hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#111827] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Creating account…
            </>
          ) : (
            'Create Administrator Account'
          )}
        </button>
      </form>
    </>
  );
}
