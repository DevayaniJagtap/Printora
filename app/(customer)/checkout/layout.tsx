import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/actions/user';
import CheckoutClientLayout from './CheckoutClientLayout';

export default async function CheckoutRootLayout({ children }: { children: React.ReactNode }) {
  const currentUser = await getCurrentUser();
  if (!currentUser) redirect('/signin?redirect=/checkout');

  return <CheckoutClientLayout>{children}</CheckoutClientLayout>;
}
