'use server';

import { dbConnect } from '@/lib/mongodb';
import { Cart } from '@/models/Cart';
import { getSession, withAuth, type AuthGuarded } from '@/lib/session';
import { addOrIncrementCartItem, removeCartItem, replaceCartItem, type CartItem } from '@/lib/cart';

async function loadCartDoc(userId: string) {
  await dbConnect();
  let cart = await Cart.findOne({ userId });
  if (!cart) cart = await Cart.create({ userId, items: [] });
  return cart;
}

/** Soft read — anonymous visitors simply see an empty cart, no auth gate. */
export async function getCart(): Promise<CartItem[]> {
  const session = await getSession();
  if (!session) return [];

  await dbConnect();
  const cart = await Cart.findOne({ userId: session.userId });
  return cart ? JSON.parse(JSON.stringify(cart.items)) : [];
}

export async function addToCart(item: CartItem): Promise<AuthGuarded<CartItem[]>> {
  return withAuth(async (userId) => {
    const cart = await loadCartDoc(userId);
    cart.items = addOrIncrementCartItem(cart.items, item);
    await cart.save();
    return JSON.parse(JSON.stringify(cart.items));
  });
}

/** Used by the Edit flow — replaces the item at cartId, re-merging if the edit now matches another entry. */
export async function updateCartItem(cartId: string, updatedItem: CartItem): Promise<AuthGuarded<CartItem[]>> {
  return withAuth(async (userId) => {
    const cart = await loadCartDoc(userId);
    cart.items = replaceCartItem(cart.items, cartId, updatedItem);
    await cart.save();
    return JSON.parse(JSON.stringify(cart.items));
  });
}

export async function updateCartQuantity(cartId: string, quantity: number): Promise<AuthGuarded<CartItem[]>> {
  return withAuth(async (userId) => {
    const cart = await loadCartDoc(userId);
    if (quantity >= 1) {
      cart.items = cart.items.map((it) => (it.cartId === cartId ? { ...it, quantity } : it));
      await cart.save();
    }
    return JSON.parse(JSON.stringify(cart.items));
  });
}

export async function removeFromCart(cartId: string): Promise<AuthGuarded<CartItem[]>> {
  return withAuth(async (userId) => {
    const cart = await loadCartDoc(userId);
    cart.items = removeCartItem(cart.items, cartId);
    await cart.save();
    return JSON.parse(JSON.stringify(cart.items));
  });
}

export async function clearCart(): Promise<AuthGuarded<void>> {
  return withAuth(async (userId) => {
    await dbConnect();
    await Cart.updateOne({ userId }, { $set: { items: [] } }, { upsert: true });
  });
}
