import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/actions/user';
import CartPageClient from './CartPageClient';

export default async function CartPage() {
  const currentUser = await getCurrentUser();
  if (!currentUser) redirect('/signin?redirect=/cart');

  return <CartPageClient />;
}
