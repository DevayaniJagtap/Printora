import type { CartItem } from '@/lib/cart';
import type { Address } from './address';
import type { PaymentInfo } from './payment';
import type { OrderTotals } from './checkout';
import type { OrderStatus, OrderPaymentStatus } from '@/models/Order';

export interface Order extends OrderTotals {
  orderId: string;
  orderDate: string;
  estimatedDelivery: string;
  items: CartItem[];
  address: Address;
  payment: PaymentInfo;
  couponCode?: string;
  giftNote?: string;
  status: OrderStatus;
  paymentStatus: OrderPaymentStatus;
}
