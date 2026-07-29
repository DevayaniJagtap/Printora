'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useCheckout } from '@/hooks/useCheckout';
import AddressCard from '@/components/checkout/AddressCard';
import AddressForm from '@/components/checkout/AddressForm';
import OrderSummary from '@/components/checkout/OrderSummary';
import type { Address, AddressInput } from '@/types/address';
import type { Result } from '@/types/result';

type FormMode = { type: 'none' } | { type: 'add' } | { type: 'edit'; addressId: string };

export default function CheckoutAddressPage() {
  const { addresses, selectedAddressId, selectAddress, addAddress, updateAddress, deleteAddress, setDefaultAddress } = useCheckout();
  const [formMode, setFormMode] = useState<FormMode>(addresses.length === 0 ? { type: 'add' } : { type: 'none' });

  const editingAddress = formMode.type === 'edit' ? addresses.find((a) => a.addressId === formMode.addressId) : undefined;

  async function handleSubmit(input: AddressInput): Promise<Result<Address>> {
    const result = formMode.type === 'edit' ? await updateAddress(formMode.addressId, input) : await addAddress(input);
    if (result.success) setFormMode({ type: 'none' });
    return result;
  }

  async function handleDelete(addressId: string) {
    await deleteAddress(addressId);
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_380px]">
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-[26px] font-bold text-slate-900">Shipping Address</h1>
          <p className="mt-1 text-[14px] text-slate-500">Choose where you&apos;d like your order delivered.</p>
        </div>

        {addresses.length > 0 && (
          <div className="flex flex-col gap-3">
            {addresses.map((address) => (
              <AddressCard
                key={address.addressId}
                address={address}
                selected={selectedAddressId === address.addressId}
                onSelect={() => selectAddress(address.addressId)}
                onEdit={() => setFormMode({ type: 'edit', addressId: address.addressId })}
                onDelete={() => handleDelete(address.addressId)}
                onSetDefault={() => setDefaultAddress(address.addressId)}
              />
            ))}
          </div>
        )}

        {formMode.type === 'none' ? (
          <button
            type="button"
            onClick={() => setFormMode({ type: 'add' })}
            className="flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 py-4 text-[14px] font-semibold text-slate-600 transition hover:border-blue-400 hover:text-blue-700"
          >
            <Plus className="h-4 w-4" />
            Add New Address
          </button>
        ) : (
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6">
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
      </div>

      <div className="lg:sticky lg:top-24 lg:self-start">
        <OrderSummary
          hideItems
          actionLabel="Continue to Payment"
          actionHref="/checkout/payment"
          actionDisabled={!selectedAddressId}
        />
      </div>
    </div>
  );
}
