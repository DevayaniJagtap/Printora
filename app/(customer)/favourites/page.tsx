import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/actions/user';
import FavouritesPageClient from './FavouritesPageClient';

export default async function FavouritesPage() {
  const currentUser = await getCurrentUser();
  if (!currentUser) redirect('/signin?redirect=/favourites');

  return <FavouritesPageClient />;
}
