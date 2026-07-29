export interface OrderTotals {
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  couponLabel?: string;
  grandTotal: number;
}

export interface CheckoutState {
  couponCode?: string;
  giftNote?: string;
  selectedAddressId?: string;
  updatedAt: string;
}
