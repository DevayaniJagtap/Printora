'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, Check, Loader2 } from 'lucide-react';
import FloatingField from '@/app/components/auth/FloatingField';
import MobileNumberField from '@/components/shared/MobileNumberField';
import { mobileNumberSchema } from '@/lib/validators';
import { getProfile, updateProfile } from '@/actions/user';

const schema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  mobile: mobileNumberSchema,
});

type FormData = z.infer<typeof schema>;

export default function AccountEditPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [isHydrated, setIsHydrated] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  useEffect(() => {
    getProfile().then((result) => {
      if (!result.ok) {
        router.push('/signin?redirect=/account/edit');
        return;
      }
      reset({ firstName: result.data.firstName, lastName: result.data.lastName, mobile: result.data.mobile });
      setEmail(result.data.email);
      setIsHydrated(true);
    });
  }, [router, reset]);

  const onSubmit = async (data: FormData) => {
    setServerError(null);
    const result = await updateProfile(data);
    if (!result.ok) {
      router.push('/signin?redirect=/account/edit');
      return;
    }
    if (!result.data.success) {
      setServerError(result.data.error);
      return;
    }
    setSuccess(true);
    setTimeout(() => router.push('/account'), 1000);
  };

  if (!isHydrated) return null;

  return (
    <main className="mx-auto w-full max-w-[520px] px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/account" className="mb-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-slate-600 hover:text-blue-700">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Your Account
      </Link>

      <div className="rounded-2xl border border-slate-200/80 bg-white p-8">
        <h1 className="text-[22px] font-bold text-slate-900">Edit Profile</h1>
        <p className="mt-1 text-[14px] text-slate-500">Update your name and phone number.</p>

        {success ? (
          <div className="py-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-50 ring-4 ring-green-100">
              <Check className="h-7 w-7 text-green-500" strokeWidth={2.5} />
            </div>
            <p className="text-[15px] font-semibold text-slate-800">Profile updated</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-slate-500">Email address</label>
              <p className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-[14px] text-slate-500">{email}</p>
              <p className="mt-1 text-[11.5px] text-slate-400">Email changes aren&apos;t supported in this demo.</p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FloatingField id="firstName" type="text" label="First name" autoComplete="given-name" registration={register('firstName')} error={errors.firstName?.message} />
              <FloatingField id="lastName" type="text" label="Last name" autoComplete="family-name" registration={register('lastName')} error={errors.lastName?.message} />
            </div>

            <MobileNumberField id="mobile" label="Mobile number" registration={register('mobile')} error={errors.mobile?.message} />

            {serverError && <p className="text-[13px] text-red-600">{serverError}</p>}

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-1 flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#2563EB] py-3.5 text-[15px] font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Saving…
                </>
              ) : (
                'Save Changes'
              )}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
