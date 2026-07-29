'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AlertCircle, Banknote, CreditCard, Landmark, MapPin, Pencil, Smartphone } from 'lucide-react';
import { useCart } from '@/components/cart/CartContext';
import { useCheckout } from '@/hooks/useCheckout';
import OrderSummary from '@/components/checkout/OrderSummary';
import type { PaymentMethodType } from '@/types/payment';

const PAYMENT_LABEL: Record<PaymentMethodType, string> = {
  upi: 'UPI',
  'credit-card': 'Credit Card',
  'debit-card': 'Debit Card',
  'net-banking': 'Net Banking',
  cod: 'Cash on Delivery',
};

const PAYMENT_ICON: Record<PaymentMethodType, typeof Smartphone> = {
  upi: Smartphone,
  'credit-card': CreditCard,
  'debit-card': CreditCard,
  'net-banking': Landmark,
  cod: Banknote,
};

function titleCase(key: string): string {
  return key.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/^./, (c) => c.toUpperCase()).trim();
}

export default function CheckoutReviewPage() {
  const router = useRouter();
  const { items } = useCart();
  const { isHydrated, selectedAddress, payment, placeOrder, orderJustPlaced } = useCheckout();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Skip back a step if the user jumps ahead without an address or payment
  // method. Skipped once an order has just been placed — placeOrder()
  // clears the saved payment method as part of the same flow, and without
  // this check that clears-to-null state races the redirect to
  // /order-success and can win, stranding the user back on /checkout/payment.
  useEffect(() => {
    if (!isHydrated || orderJustPlaced) return;
    if (!selectedAddress) {
      router.replace('/checkout/address');
    } else if (!payment) {
      router.replace('/checkout/payment');
    }
  }, [isHydrated, selectedAddress, payment, orderJustPlaced, router]);

  if (!isHydrated || !selectedAddress || !payment) return null;

  const PaymentIcon = PAYMENT_ICON[payment.method];

  async function handlePlaceOrder() {
    setError(null);
    setIsSubmitting(true);
    const result = await placeOrder();
    setIsSubmitting(false);
    if (!result.success) {
      setError(result.error);
      return;
    }
    router.push(`/order-success?orderId=${result.data.orderId}`);
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_380px]">
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-[26px] font-bold text-slate-900">Review Your Order</h1>
          <p className="mt-1 text-[14px] text-slate-500">Double-check everything before you place your order.</p>
        </div>

        {/* Shipping address */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-[15px] font-bold text-slate-900">
              <MapPin className="h-4 w-4 text-blue-600" />
              Shipping Address
            </h2>
            <Link href="/checkout/address" className="flex items-center gap-1 text-[13px] font-semibold text-blue-600 hover:underline">
              <Pencil className="h-3 w-3" /> Edit
            </Link>
          </div>
          <p className="mt-3 text-[14px] font-semibold text-slate-900">
            {selectedAddress.firstName} {selectedAddress.lastName}
            <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">{selectedAddress.addressType}</span>
          </p>
          <p className="mt-1 text-[13.5px] leading-6 text-slate-600">
            {selectedAddress.addressLine1}{selectedAddress.addressLine2 ? `, ${selectedAddress.addressLine2}` : ''}, {selectedAddress.city}, {selectedAddress.state} {selectedAddress.pincode}, {selectedAddress.country}
          </p>
          <p className="mt-1 text-[13px] text-slate-500">{selectedAddress.phone} · {selectedAddress.email}</p>
        </div>

        {/* Payment method */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-[15px] font-bold text-slate-900">
              <PaymentIcon className="h-4 w-4 text-blue-600" />
              Payment Method
            </h2>
            <Link href="/checkout/payment" className="flex items-center gap-1 text-[13px] font-semibold text-blue-600 hover:underline">
              <Pencil className="h-3 w-3" /> Edit
            </Link>
          </div>
          <p className="mt-3 text-[14px] font-semibold text-slate-900">{PAYMENT_LABEL[payment.method]}</p>
          {payment.cardNumberMasked && <p className="mt-0.5 text-[13.5px] text-slate-600">{payment.cardHolder} · {payment.cardNumberMasked}</p>}
          {payment.upiId && <p className="mt-0.5 text-[13.5px] text-slate-600">{payment.upiId}</p>}
          {payment.bankName && <p className="mt-0.5 text-[13.5px] text-slate-600">{payment.bankName}</p>}
        </div>

        {/* Products */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6">
          <h2 className="text-[15px] font-bold text-slate-900">
            Order Items <span className="font-normal text-slate-400">({items.length})</span>
          </h2>
          <div className="mt-4 flex flex-col gap-4">
            {items.map((item) => {
              const customizationEntries = Object.entries(item.customization ?? {}).filter(([, v]) => v !== '' && v != null);
              const fileEntries = Object.entries(item.uploadedFiles ?? {});
              return (
                <div key={item.cartId} className="flex gap-4 border-t border-slate-100 pt-4 first:border-t-0 first:pt-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.productName} className="h-20 w-20 flex-none rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-blue-600">{item.category}</span>
                    <p className="text-[14.5px] font-semibold text-slate-900">{item.productName}</p>

                    {customizationEntries.length > 0 && (
                      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[12.5px] text-slate-600">
                        {customizationEntries.map(([k, v]) => (
                          <span key={k}>
                            <span className="text-slate-400">{titleCase(k)}:</span> <span className="font-medium">{String(v)}</span>
                          </span>
                        ))}
                      </div>
                    )}

                    {fileEntries.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {fileEntries.map(([key, file]) => (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img key={key} src={file.previewUrl} alt={file.name} title={`${titleCase(key)}: ${file.name}`} className="h-9 w-9 rounded border border-slate-200 object-cover" />
                        ))}
                      </div>
                    )}

                    <div className="mt-2 flex items-center justify-between">
                      <p className="text-[12.5px] text-slate-500">Qty {item.quantity} · {item.deliveryOption}</p>
                      <p className="text-[14px] font-semibold text-slate-900">₹{Math.round(item.price * item.quantity).toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {error && (
          <p className="flex items-center gap-1.5 text-[13px] text-red-600">
            <AlertCircle className="h-3.5 w-3.5 flex-none" />
            {error}
          </p>
        )}
      </div>

      <div className="lg:sticky lg:top-24 lg:self-start">
        <OrderSummary
          hideItems
          actionLabel="Place Order"
          onAction={handlePlaceOrder}
          isSubmitting={isSubmitting}
        />
      </div>
    </div>
  );
}
