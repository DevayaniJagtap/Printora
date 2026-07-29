'use client';

import { Heart } from 'lucide-react';
import { useFavourites, type FavouriteItem } from './FavouritesContext';

interface Props {
  product: FavouriteItem;
  className?: string;
  iconClassName?: string;
  activeIconClassName?: string;
  inactiveIconClassName?: string;
  children?: React.ReactNode;
}

export default function FavouriteButton({
  product,
  className,
  iconClassName = 'h-5 w-5 transition-colors',
  activeIconClassName = 'fill-rose-500 text-rose-500',
  inactiveIconClassName = 'text-slate-500 hover:text-rose-400',
  children,
}: Props) {
  const { isFavourite, toggleFavourite } = useFavourites();
  const active = isFavourite(product.id);

  return (
    <button
      type="button"
      onClick={() => toggleFavourite(product)}
      aria-label={active ? `Remove ${product.name} from favourites` : `Add ${product.name} to favourites`}
      aria-pressed={active}
      className={className}
    >
      <Heart className={`${iconClassName} ${active ? activeIconClassName : inactiveIconClassName}`} />
      {children}
    </button>
  );
}
