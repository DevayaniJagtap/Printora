'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import {
  addAddress as addAddressAction,
  deleteAddress as deleteAddressAction,
  getAddresses,
  setDefaultAddress as setDefaultAddressAction,
  updateAddress as updateAddressAction,
} from '@/actions/address';
import AddressCard from '@/components/checkout/AddressCard';
import AddressForm from '@/components/checkout/AddressForm';
import type { Address, AddressInput } from '@/types/address';
import type { Result } from '@/types/result';

type FormMode = { type: 'none' } | { type: 'add' } | { type: 'edit'; addressId: string };

export default function AccountAddressesPage() {
  const router = useRouter();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [formMode, setFormMode] = useState<FormMode>({ type: 'none' });

  useEffect(() => {
    getAddresses().then((result) => {
      if (!result.ok) {
        router.push('/signin?redirect=/account/addresses');
        return;
      }
      setAddresses(result.data);
      if (result.data.length === 0) setFormMode({ type: 'add' });
      setIsHydrated(true);
    });
  }, [router]);

  const editingAddress = formMode.type === 'edit' ? addresses.find((a) => a.addressId === formMode.addressId) : undefined;

  async function refresh() {
    const result = await getAddresses();
    if (result.ok) setAddresses(result.data);
  }

  async function handleSubmit(input: AddressInput): Promise<Result<Address>> {
    const guarded = formMode.type === 'edit'
      ? await updateAddressAction(formMode.addressId, input)
      : await addAddressAction(input);

    if (!guarded.ok) {
      router.push('/signin?redirect=/account/addresses');
      return { success: false, error: 'Please sign in to continue.' };
    }
    if (guarded.data.success) {
      await refresh();
      setFormMode({ type: 'none' });
    }
    return guarded.data;
  }

  async function handleDelete(addressId: string) {
    await deleteAddressAction(addressId);
    await refresh();
  }

  async function handleSetDefault(addressId: string) {
    await setDefaultAddressAction(addressId);
    await refresh();
  }

  if (!isHydrated) return null;

  return (
    <main className="mx-auto w-full max-w-[800px] px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/account" className="mb-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-slate-600 hover:text-blue-700">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Your Account
      </Link>

      <h1 className="text-[26px] font-bold text-slate-900">Your Addresses</h1>
      <p className="mt-1 text-[14px] text-slate-500">Manage the addresses saved to your Printora account.</p>

      <div className="mt-8 flex flex-col gap-3">
        {addresses.map((address) => (
          <AddressCard
            key={address.addressId}
            address={address}
            selected={false}
            hideSelector
            onSelect={() => setFormMode({ type: 'edit', addressId: address.addressId })}
            onEdit={() => setFormMode({ type: 'edit', addressId: address.addressId })}
            onDelete={() => handleDelete(address.addressId)}
            onSetDefault={() => handleSetDefault(address.addressId)}
          />
        ))}
      </div>

      {formMode.type === 'none' ? (
        <button
          type="button"
          onClick={() => setFormMode({ type: 'add' })}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 py-4 text-[14px] font-semibold text-slate-600 transition hover:border-blue-400 hover:text-blue-700"
        >
          <Plus className="h-4 w-4" />
          Add New Address
        </button>
      ) : (
        <div className="mt-4 rounded-2xl border border-slate-200/80 bg-white p-6">
          <h2 className="mb-5 text-[16px] font-bold text-slate-900">
            {formMode.type === 'edit' ? 'Edit Address' : 'Add New Address'}
          </h2>
          <AddressForm
            initialValues={editingAddress}
            submitLabel={formMode.type === 'edit' ? 'Save Changes' : 'Add Address'}
            onSubmit={handleSubmit}
            onCancel={addresses.length > 0 ? () => setFormMode({ type: 'none' }) : undefined}
          />
        </div>
      )}
    </main>
  );
}
