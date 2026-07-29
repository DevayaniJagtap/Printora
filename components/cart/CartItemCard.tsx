'use client';

import Link from 'next/link';
import { Minus, Pencil, Plus, Trash2 } from 'lucide-react';
import type { CartItem } from '@/lib/cart';

function titleCase(key: string): string {
  return key
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/^./, (c) => c.toUpperCase())
    .trim();
}

function formatMoney(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export default function CartItemCard({
  item,
  onRemove,
  onQuantityChange,
}: {
  item: CartItem;
  onRemove: (cartId: string) => void;
  onQuantityChange: (cartId: string, quantity: number) => void;
}) {
  const customizationEntries = Object.entries(item.customization ?? {}).filter(
    ([, value]) => value !== '' && value !== undefined && value !== null,
  );
  const fileEntries = Object.entries(item.uploadedFiles ?? {});

  return (
    <article className="flex flex-col gap-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.06)] sm:flex-row">
      {/* Image */}
      <div className="h-32 w-full flex-none overflow-hidden rounded-xl bg-slate-100 sm:h-32 sm:w-32">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.image} alt={item.productName} className="h-full w-full object-cover" />
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wide text-blue-600">{item.category}</span>
            <h3 className="mt-0.5 text-[16px] font-semibold leading-snug text-slate-900">{item.productName}</h3>
          </div>
          <p className="text-[17px] font-bold text-slate-950">{formatMoney(item.price)}</p>
        </div>

        {/* Customization summary */}
        {(customizationEntries.length > 0 || item.deliveryOption) && (
          <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-slate-600">
            {customizationEntries.map(([key, value]) => (
              <span key={key}>
                <span className="text-slate-400">{titleCase(key)}:</span>{' '}
                <span className="font-medium text-slate-800">{String(value)}</span>
              </span>
            ))}
            {item.deliveryOption && (
              <span>
                <span className="text-slate-400">Delivery:</span>{' '}
                <span className="font-medium text-slate-800">{item.deliveryOption}</span>
              </span>
            )}
          </div>
        )}

        {/* Uploaded file previews */}
        {fileEntries.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {fileEntries.map(([key, file]) => (
              <div key={key} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-1.5 pr-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={file.previewUrl} alt={file.name} className="h-9 w-9 rounded object-cover" />
                <div className="leading-tight">
                  <p className="text-[10px] uppercase tracking-wide text-slate-400">{titleCase(key)}</p>
                  <p className="max-w-[120px] truncate text-[12px] font-medium text-slate-700">{file.name}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer: qty + actions */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => onQuantityChange(item.cartId, item.quantity - 1)}
                disabled={item.quantity <= 1}
                aria-label={`Decrease quantity of ${item.productName}`}
                className="flex h-9 w-9 items-center justify-center text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-10 text-center text-[14px] font-semibold text-slate-900">{item.quantity}</span>
              <button
                type="button"
                onClick={() => onQuantityChange(item.cartId, item.quantity + 1)}
                aria-label={`Increase quantity of ${item.productName}`}
                className="flex h-9 w-9 items-center justify-center text-slate-600 transition hover:bg-slate-50"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="text-[13px] text-slate-500">
              Line total <span className="font-semibold text-slate-800">{formatMoney(item.price * item.quantity)}</span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href={`${item.route}?cartId=${item.cartId}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-[13px] font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit
            </Link>
            <button
              type="button"
              onClick={() => onRemove(item.cartId)}
              aria-label={`Remove ${item.productName} from cart`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-[13px] font-semibold text-slate-700 transition hover:border-rose-300 hover:text-rose-600"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Remove
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
