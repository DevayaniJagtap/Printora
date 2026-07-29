'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/components/cart/CartContext';
import {
  addAddress as addAddressAction,
  deleteAddress as deleteAddressAction,
  getAddresses as getAddressesAction,
  setDefaultAddress as setDefaultAddressAction,
  updateAddress as updateAddressAction,
} from '@/actions/address';
import { getCheckoutState, saveCheckoutState as saveCheckoutStateAction } from '@/actions/checkout';
import { getPayment, savePayment as savePaymentAction } from '@/actions/payment';
import { placeOrder as placeOrderAction } from '@/actions/order';
import { calculateTotals, estimateDeliveryDate, getCoupon } from '@/lib/checkout';
import type { Address, AddressInput } from '@/types/address';
import type { PaymentInfo, PaymentInput } from '@/types/payment';
import type { OrderTotals } from '@/types/checkout';
import type { Order } from '@/types/order';
import type { Result } from '@/types/result';

interface CheckoutContextValue {
  isHydrated: boolean;
  /** True from the moment an order is successfully placed until the next mount — tells CheckoutGuard not to bounce to /cart while the cart-cleared state races the redirect to /order-success. */
  orderJustPlaced: boolean;

  // Addresses
  addresses: Address[];
  selectedAddressId: string | null;
  selectAddress: (addressId: string) => void;
  addAddress: (input: AddressInput) => Promise<Result<Address>>;
  updateAddress: (addressId: string, input: AddressInput) => Promise<Result<Address>>;
  deleteAddress: (addressId: string) => Promise<void>;
  setDefaultAddress: (addressId: string) => Promise<void>;
  selectedAddress: Address | undefined;

  // Payment
  payment: PaymentInfo | null;
  setPayment: (input: PaymentInput) => Promise<Result<PaymentInfo>>;

  // Coupon + gift note
  couponCode: string;
  couponError: string | null;
  applyCoupon: (code: string) => void;
  removeCoupon: () => void;
  giftNote: string;
  setGiftNote: (note: string) => void;

  // Pricing
  totals: OrderTotals;
  estimatedDeliveryIso: string;

  // Order placement
  placeOrder: () => Promise<Result<Order>>;
}

const CheckoutContext = createContext<CheckoutContextValue | undefined>(undefined);

export function CheckoutProvider({ children }: { children: React.ReactNode }) {
  const { subtotal, refreshCart } = useCart();
  const router = useRouter();

  const [isHydrated, setIsHydrated] = useState(false);
  const [orderJustPlaced, setOrderJustPlaced] = useState(false);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [payment, setPaymentState] = useState<PaymentInfo | null>(null);
  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState<string | null>(null);
  const [giftNote, setGiftNoteState] = useState('');
  // `new Date()` is non-deterministic between the server render and the
  // client's first render, so it must never be computed inline during
  // render (via useMemo or otherwise) — start empty and fill in after
  // mount, same as every other piece of client-only state here.
  const [estimatedDeliveryIso, setEstimatedDeliveryIso] = useState('');

  function redirectToSignIn() {
    router.push(`/signin?redirect=${encodeURIComponent(window.location.pathname)}`);
  }

  // Load everything after mount only — keeps server/first-client render
  // identical (empty) so there is no hydration mismatch. Reads are soft:
  // an anonymous visitor here (cart is empty, so the layout guard will
  // already be sending them to /cart) just sees empty defaults.
  useEffect(() => {
    (async () => {
      const addressResult = await getAddressesAction();
      const loadedAddresses = addressResult.ok ? addressResult.data : [];
      setAddresses(loadedAddresses);

      const savedState = await getCheckoutState();
      const defaultAddress = loadedAddresses.find((a) => a.isDefault) ?? loadedAddresses[0];
      setSelectedAddressId(savedState?.selectedAddressId ?? defaultAddress?.addressId ?? null);
      setCouponCode(savedState?.couponCode ?? '');
      setGiftNoteState(savedState?.giftNote ?? '');

      setPaymentState(await getPayment());
      setEstimatedDeliveryIso(estimateDeliveryDate());
      setIsHydrated(true);
    })();
  }, []);

  // Persist coupon/gift-note/selected-address to MongoDB on every change.
  useEffect(() => {
    if (!isHydrated) return;
    saveCheckoutStateAction({
      couponCode: couponCode || undefined,
      giftNote: giftNote || undefined,
      selectedAddressId: selectedAddressId ?? undefined,
    });
  }, [isHydrated, couponCode, giftNote, selectedAddressId]);

  function selectAddress(addressId: string) {
    setSelectedAddressId(addressId);
  }

  async function addAddress(input: AddressInput): Promise<Result<Address>> {
    const guarded = await addAddressAction(input);
    if (!guarded.ok) {
      redirectToSignIn();
      return { success: false, error: 'Please sign in to continue.' };
    }
    if (guarded.data.success) {
      const refreshed = await getAddressesAction();
      if (refreshed.ok) setAddresses(refreshed.data);
      setSelectedAddressId(guarded.data.data.addressId);
    }
    return guarded.data;
  }

  async function updateAddress(addressId: string, input: AddressInput): Promise<Result<Address>> {
    const guarded = await updateAddressAction(addressId, input);
    if (!guarded.ok) {
      redirectToSignIn();
      return { success: false, error: 'Please sign in to continue.' };
    }
    if (guarded.data.success) {
      const refreshed = await getAddressesAction();
      if (refreshed.ok) setAddresses(refreshed.data);
    }
    return guarded.data;
  }

  async function deleteAddress(addressId: string): Promise<void> {
    const result = await deleteAddressAction(addressId);
    if (!result.ok) {
      redirectToSignIn();
      return;
    }
    const refreshed = await getAddressesAction();
    const remaining = refreshed.ok ? refreshed.data : [];
    setAddresses(remaining);
    if (selectedAddressId === addressId) {
      setSelectedAddressId(remaining.find((a) => a.isDefault)?.addressId ?? remaining[0]?.addressId ?? null);
    }
  }

  async function setDefaultAddress(addressId: string): Promise<void> {
    const result = await setDefaultAddressAction(addressId);
    if (!result.ok) {
      redirectToSignIn();
      return;
    }
    const refreshed = await getAddressesAction();
    if (refreshed.ok) setAddresses(refreshed.data);
  }

  async function setPayment(input: PaymentInput): Promise<Result<PaymentInfo>> {
    const guarded = await savePaymentAction(input);
    if (!guarded.ok) {
      redirectToSignIn();
      return { success: false, error: 'Please sign in to continue.' };
    }
    if (guarded.data.success) setPaymentState(guarded.data.data);
    return guarded.data;
  }

  function applyCoupon(code: string) {
    if (!code.trim()) {
      setCouponError('Please enter a coupon code.');
      return;
    }
    if (!getCoupon(code)) {
      setCouponError('This coupon code is invalid or has expired.');
      return;
    }
    setCouponCode(code.trim().toUpperCase());
    setCouponError(null);
  }

  function removeCoupon() {
    setCouponCode('');
    setCouponError(null);
  }

  function setGiftNote(note: string) {
    setGiftNoteState(note);
  }

  const totals = useMemo(() => calculateTotals(subtotal, couponCode || undefined), [subtotal, couponCode]);
  const selectedAddress = addresses.find((a) => a.addressId === selectedAddressId);

  async function placeOrder(): Promise<Result<Order>> {
    const guarded = await placeOrderAction();
    if (!guarded.ok) {
      redirectToSignIn();
      return { success: false, error: 'Please sign in to continue.' };
    }
    if (guarded.data.success) {
      // Set before refreshCart() empties `items` — CheckoutGuard reads this
      // to know the empty cart means "order just placed, navigating away,"
      // not "cart is empty, bounce to /cart."
      setOrderJustPlaced(true);
      await refreshCart();
      setPaymentState(null);
      setCouponCode('');
      setGiftNoteState('');
    }
    return guarded.data;
  }

  return (
    <CheckoutContext.Provider
      value={{
        isHydrated,
        orderJustPlaced,
        addresses,
        selectedAddressId,
        selectAddress,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
        selectedAddress,
        payment,
        setPayment,
        couponCode,
        couponError,
        applyCoupon,
        removeCoupon,
        giftNote,
        setGiftNote,
        totals,
        estimatedDeliveryIso,
        placeOrder,
      }}
    >
      {children}
    </CheckoutContext.Provider>
  );
}

export function useCheckoutContext(): CheckoutContextValue {
  const ctx = useContext(CheckoutContext);
  if (!ctx) throw new Error('useCheckoutContext must be used within a CheckoutProvider');
  return ctx;
}
