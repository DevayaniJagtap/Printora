'use client';

import { Building2, Home, MapPin, Pencil, Trash2 } from 'lucide-react';
import type { Address } from '@/types/address';

const TYPE_ICON = { Home, Office: Building2, Other: MapPin } as const;

export default function AddressCard({
  address,
  selected,
  onSelect,
  onEdit,
  onDelete,
  onSetDefault,
  hideSelector = false,
}: {
  address: Address;
  selected: boolean;
  onSelect: () => void;
  onEdit: () => void;
  onDelete: () => void;
  /** Omit to hide the "Set as Default" action (e.g. while a form is open elsewhere). */
  onSetDefault?: () => void;
  /** Hides the radio-style selection indicator — use when this card is shown in a management context rather than a "choose one" checkout step. */
  hideSelector?: boolean;
}) {
  const Icon = TYPE_ICON[address.addressType];

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex w-full flex-col gap-2 rounded-2xl border p-5 text-left transition ${
        selected ? 'border-blue-600 bg-blue-50/50 ring-1 ring-blue-600' : 'border-slate-200 bg-white hover:border-blue-300'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          {!hideSelector && (
            <span
              className={`flex h-5 w-5 flex-none items-center justify-center rounded-full border-2 ${
                selected ? 'border-blue-600 bg-blue-600' : 'border-slate-300'
              }`}
            >
              {selected && <span className="h-2 w-2 rounded-full bg-white" />}
            </span>
          )}
          <span className="flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
            <Icon className="h-3 w-3" />
            {address.addressType}
          </span>
          {address.isDefault ? (
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">Default</span>
          ) : (
            onSetDefault && (
              <span
                role="button"
                tabIndex={0}
                onClick={(e) => {
                  e.stopPropagation();
                  onSetDefault();
                }}
                onKeyDown={(e) => e.key === 'Enter' && onSetDefault()}
                className="rounded-full px-2.5 py-1 text-[11px] font-semibold text-blue-600 transition hover:bg-blue-50"
              >
                Set as Default
              </span>
            )
          )}
        </div>
        <div className="flex items-center gap-1">
          <span
            role="button"
            tabIndex={0}
            onClick={(e) => {
              e.stopPropagation();
              onEdit();
            }}
            onKeyDown={(e) => e.key === 'Enter' && onEdit()}
            aria-label={`Edit address for ${address.firstName} ${address.lastName}`}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white hover:text-blue-600"
          >
            <Pencil className="h-3.5 w-3.5" />
          </span>
          <span
            role="button"
            tabIndex={0}
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            onKeyDown={(e) => e.key === 'Enter' && onDelete()}
            aria-label={`Delete address for ${address.firstName} ${address.lastName}`}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white hover:text-rose-600"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>

      <div className={hideSelector ? '' : 'pl-7'}>
        <p className="text-[14.5px] font-semibold text-slate-900">
          {address.firstName} {address.lastName}
          {address.company && <span className="font-normal text-slate-500"> · {address.company}</span>}
        </p>
        <p className="mt-0.5 text-[13.5px] leading-6 text-slate-600">
          {address.addressLine1}
          {address.addressLine2 ? `, ${address.addressLine2}` : ''}, {address.city}, {address.state} {address.pincode}, {address.country}
        </p>
        <p className="mt-1 text-[13px] text-slate-500">{address.phone} · {address.email}</p>
      </div>
    </button>
  );
}
