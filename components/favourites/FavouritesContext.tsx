'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getFavorites, removeFavorite as removeFavoriteAction, toggleFavorite as toggleFavoriteAction } from '@/actions/favorite';

export interface FavouriteItem {
  id: string;
  slug: string;
  name: string;
  imageUrl: string;
  priceDisplay: string;
  category: string;
  route: string;
}

interface FavouritesContextValue {
  favourites: FavouriteItem[];
  isHydrated: boolean;
  isFavourite: (id: string) => boolean;
  toggleFavourite: (item: FavouriteItem) => Promise<void>;
  removeFavourite: (id: string) => Promise<void>;
}

const FavouritesContext = createContext<FavouritesContextValue | undefined>(undefined);

export function FavouritesProvider({ children }: { children: React.ReactNode }) {
  const [favourites, setFavourites] = useState<FavouriteItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const router = useRouter();

  // Load from MongoDB (via Server Action) after mount only — keeps server
  // and first client render identical (empty array) so there is no
  // hydration mismatch.
  useEffect(() => {
    getFavorites()
      .then(setFavourites)
      .finally(() => setIsHydrated(true));
  }, []);

  function isFavourite(id: string) {
    return favourites.some((f) => f.id === id);
  }

  async function toggleFavourite(item: FavouriteItem) {
    const result = await toggleFavoriteAction(item);
    if (!result.ok) {
      router.push(`/signin?redirect=${encodeURIComponent(window.location.pathname)}`);
      return;
    }
    setFavourites(result.data);
  }

  async function removeFavourite(id: string) {
    const result = await removeFavoriteAction(id);
    if (!result.ok) {
      router.push('/signin');
      return;
    }
    setFavourites(result.data);
  }

  return (
    <FavouritesContext.Provider value={{ favourites, isHydrated, isFavourite, toggleFavourite, removeFavourite }}>
      {children}
    </FavouritesContext.Provider>
  );
}

export function useFavourites(): FavouritesContextValue {
  const ctx = useContext(FavouritesContext);
  if (!ctx) throw new Error('useFavourites must be used within a FavouritesProvider');
  return ctx;
}
