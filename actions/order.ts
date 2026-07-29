'use server';

import { dbConnect } from '@/lib/mongodb';
import { Order as OrderModel } from '@/models/Order';
import { Cart } from '@/models/Cart';
import { Address as AddressModel } from '@/models/Address';
import { Payment as PaymentModel } from '@/models/Payment';
import { Checkout } from '@/models/Checkout';
import { withAuth, type AuthGuarded } from '@/lib/session';
import { calculateTotals, estimateDeliveryDate } from '@/lib/checkout';
import { generateOrderId } from '@/lib/order';
import type { Order } from '@/types/order';
import type { Result } from '@/types/result';

function toPlain<T>(doc: unknown): T {
  return JSON.parse(JSON.stringify(doc));
}

/**
 * Places the order using only server-persisted state — the client never
 * hands over cart contents, address, payment, or totals, so nothing here
 * can be spoofed by a tampered request.
 */
export async function placeOrder(): Promise<AuthGuarded<Result<Order>>> {
  return withAuth(async (userId): Promise<Result<Order>> => {
    await dbConnect();

    const [cart, checkoutState, payment] = await Promise.all([
      Cart.findOne({ userId }),
      Checkout.findOne({ userId }),
      PaymentModel.findOne({ userId }),
    ]);

    const items = cart?.items ?? [];
    if (items.length === 0) return { success: false, error: 'Your cart is empty.' };
    if (!payment) return { success: false, error: 'Please select a payment method.' };

    const selectedAddressId = checkoutState?.selectedAddressId;
    const address = selectedAddressId
      ? await AddressModel.findOne({ addressId: selectedAddressId, userId })
      : await AddressModel.findOne({ userId, isDefault: true });
    if (!address) return { success: false, error: 'Please select a shipping address.' };

    const subtotal = items.reduce((sum, it) => sum + it.price * it.quantity, 0);
    const totals = calculateTotals(subtotal, checkoutState?.couponCode);

    const order = await OrderModel.create({
      userId,
      orderId: generateOrderId(),
      orderDate: new Date().toISOString(),
      estimatedDelivery: estimateDeliveryDate(),
      items: toPlain(items),
      address: toPlain(address),
      payment: toPlain(payment),
      couponCode: checkoutState?.couponCode,
      giftNote: checkoutState?.giftNote,
      // Cash on Delivery hasn't actually been collected yet; every other
      // method is mock-confirmed at checkout (no real gateway in this app).
      paymentStatus: payment.method === 'cod' ? 'pending' : 'paid',
      ...totals,
    });

    await Promise.all([
      Cart.updateOne({ userId }, { $set: { items: [] } }),
      Checkout.deleteOne({ userId }),
      PaymentModel.deleteOne({ userId }),
    ]);

    return { success: true, data: toPlain(order) };
  });
}

export async function getOrders(): Promise<AuthGuarded<Order[]>> {
  return withAuth(async (userId) => {
    await dbConnect();
    const orders = await OrderModel.find({ userId }).sort({ orderDate: -1 });
    return toPlain(orders);
  });
}

export async function getOrderById(orderId: string): Promise<AuthGuarded<Order | undefined>> {
  return withAuth(async (userId) => {
    await dbConnect();
    const order = await OrderModel.findOne({ orderId, userId });
    return order ? toPlain(order) : undefined;
  });
}
