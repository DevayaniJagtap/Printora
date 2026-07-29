'use server';

import { dbConnect } from '@/lib/mongodb';
import { Favorite } from '@/models/Favorite';
import { getSession, withAuth, type AuthGuarded } from '@/lib/session';
import type { FavouriteItem } from '@/components/favourites/FavouritesContext';

async function loadFavoriteDoc(userId: string) {
  await dbConnect();
  let doc = await Favorite.findOne({ userId });
  if (!doc) doc = await Favorite.create({ userId, items: [] });
  return doc;
}

/** Soft read — anonymous visitors simply see no favourites, no auth gate. */
export async function getFavorites(): Promise<FavouriteItem[]> {
  const session = await getSession();
  if (!session) return [];

  await dbConnect();
  const doc = await Favorite.findOne({ userId: session.userId });
  return doc ? JSON.parse(JSON.stringify(doc.items)) : [];
}

export async function toggleFavorite(item: FavouriteItem): Promise<AuthGuarded<FavouriteItem[]>> {
  return withAuth(async (userId) => {
    const doc = await loadFavoriteDoc(userId);
    doc.items = doc.items.some((f) => f.id === item.id)
      ? doc.items.filter((f) => f.id !== item.id)
      : [...doc.items, item];
    await doc.save();
    return JSON.parse(JSON.stringify(doc.items));
  });
}

export async function removeFavorite(id: string): Promise<AuthGuarded<FavouriteItem[]>> {
  return withAuth(async (userId) => {
    const doc = await loadFavoriteDoc(userId);
    doc.items = doc.items.filter((f) => f.id !== id);
    await doc.save();
    return JSON.parse(JSON.stringify(doc.items));
  });
}
