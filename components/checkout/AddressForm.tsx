'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertCircle, Building2, Home, MapPin } from 'lucide-react';
import FloatingField from '@/app/components/auth/FloatingField';
import MobileNumberField from '@/components/shared/MobileNumberField';
import { mobileNumberSchema } from '@/lib/validators';
import type { Address, AddressInput, AddressType } from '@/types/address';
import type { Result } from '@/types/result';

const schema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().min(1, 'Email is required').email('Please enter a valid email address'),
  phone: mobileNumberSchema,
  company: z.string().optional(),
  addressLine1: z.string().min(1, 'Address line 1 is required'),
  addressLine2: z.string().optional(),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  country: z.string().min(1, 'Country is required'),
  pincode: z.string().min(1, 'Pincode is required').regex(/^\d{6}$/, 'Enter a valid 6-digit pincode'),
  addressType: z.enum(['Home', 'Office', 'Other']),
});

type FormData = z.infer<typeof schema>;

const ADDRESS_TYPES: { key: AddressType; icon: typeof Home }[] = [
  { key: 'Home', icon: Home },
  { key: 'Office', icon: Building2 },
  { key: 'Other', icon: MapPin },
];

export default function AddressForm({
  initialValues,
  onSubmit,
  onCancel,
  submitLabel = 'Save Address',
}: {
  initialValues?: Partial<AddressInput>;
  onSubmit: (input: AddressInput) => Promise<Result<Address>>;
  onCancel?: () => void;
  submitLabel?: string;
}) {
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: initialValues?.firstName ?? '',
      lastName: initialValues?.lastName ?? '',
      email: initialValues?.email ?? '',
      phone: initialValues?.phone ?? '',
      company: initialValues?.company ?? '',
      addressLine1: initialValues?.addressLine1 ?? '',
      addressLine2: initialValues?.addressLine2 ?? '',
      city: initialValues?.city ?? '',
      state: initialValues?.state ?? '',
      country: initialValues?.country ?? 'India',
      pincode: initialValues?.pincode ?? '',
      addressType: initialValues?.addressType ?? 'Home',
    },
  });

  const addressType = watch('addressType');

  const submit = handleSubmit(async (data) => {
    setServerError(null);
    const result = await onSubmit(data);
    if (!result.success) setServerError(result.error);
  });

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      {serverError && (
        <div
          role="alert"
          className="flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-700"
        >
          <AlertCircle className="h-4 w-4 flex-none text-red-500" />
          {serverError}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FloatingField id="firstName" type="text" label="First name" autoComplete="given-name" registration={register('firstName')} error={errors.firstName?.message} />
        <FloatingField id="lastName" type="text" label="Last name" autoComplete="family-name" registration={register('lastName')} error={errors.lastName?.message} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FloatingField id="email" type="email" label="Email" autoComplete="email" registration={register('email')} error={errors.email?.message} />
        <MobileNumberField id="phone" label="Phone number" registration={register('phone')} error={errors.phone?.message} />
      </div>

      <FloatingField id="company" type="text" label="Company (optional)" autoComplete="organization" registration={register('company')} error={errors.company?.message} />

      <FloatingField id="addressLine1" type="text" label="Address line 1" autoComplete="address-line1" registration={register('addressLine1')} error={errors.addressLine1?.message} />
      <FloatingField id="addressLine2" type="text" label="Address line 2 (optional)" autoComplete="address-line2" registration={register('addressLine2')} error={errors.addressLine2?.message} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FloatingField id="city" type="text" label="City" autoComplete="address-level2" registration={register('city')} error={errors.city?.message} />
        <FloatingField id="state" type="text" label="State" autoComplete="address-level1" registration={register('state')} error={errors.state?.message} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FloatingField id="country" type="text" label="Country" autoComplete="country-name" registration={register('country')} error={errors.country?.message} />
        <FloatingField id="pincode" type="text" label="Pincode" autoComplete="postal-code" registration={register('pincode')} error={errors.pincode?.message} />
      </div>

      <div>
        <p className="mb-2 text-[13px] font-semibold text-slate-700">Address type</p>
        <div className="flex gap-2">
          {ADDRESS_TYPES.map(({ key, icon: Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => setValue('addressType', key)}
              className={`flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-[13.5px] font-semibold transition ${
                addressType === key
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {key}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-xl border border-slate-200 py-3 text-[14px] font-semibold text-slate-700 transition hover:border-slate-300"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 rounded-xl bg-[#2563EB] py-3 text-[14px] font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
