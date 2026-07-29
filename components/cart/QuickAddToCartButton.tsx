'use client';

import { useRouter } from 'next/navigation';
import { ShoppingCart } from 'lucide-react';
import { useCart } from './CartContext';
import { useCartEdit } from './useCartEdit';
import { submitCartItem } from '@/lib/addToCartFlow';

interface Props {
  productId: string;
  slug: string;
  category: string;
  productName: string;
  price: number;
  quantity: number;
  image: string;
  customization?: Record<string, string | number | boolean>;
  className?: string;
  label?: string;
}

/** For static product surfaces with no interactive customization state — adds a sensible default selection. */
export default function QuickAddToCartButton({
  productId,
  slug,
  category,
  productName,
  price,
  quantity,
  image,
  customization,
  className,
  label,
}: Props) {
  const router = useRouter();
  const { addItem, updateItem } = useCart();
  const { cartId } = useCartEdit();

  async function handleClick() {
    const result = await submitCartItem({
      cartId: cartId ?? undefined,
      productId,
      slug,
      category,
      productName,
      price,
      quantity,
      image,
      route: window.location.pathname,
      customization: customization ?? {},
      deliveryOption: 'Standard Delivery',
      addItem,
      updateItem,
    });

    if (result.ok) {
      router.push('/cart');
      return;
    }
    if (result.error) window.alert(result.error);
  }

  return (
    <button type="button" onClick={handleClick} className={className}>
      <ShoppingCart className="h-4 w-4" />
      {cartId ? 'Update Cart' : (label ?? 'Add to Cart')}
    </button>
  );
}
