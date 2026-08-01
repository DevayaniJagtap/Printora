'use client';

import Link from 'next/link';
import { Heart, Trash2 } from 'lucide-react';
import { useFavourites } from '@/components/favourites/FavouritesContext';
import QuickAddToCartButton from '@/components/cart/QuickAddToCartButton';
import { parsePriceString } from '@/lib/cart';

export default function FavouritesPageClient() {
  const { favourites, removeFavourite } = useFavourites();

  return (
    <main className="mx-auto w-full max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-[28px] font-bold text-slate-900">My Favourites</h1>
        <p className="mt-1.5 text-[15px] text-slate-500">
          {favourites.length > 0
            ? `${favourites.length} saved product${favourites.length === 1 ? '' : 's'}`
            : 'Products you save will appear here.'}
        </p>
      </div>

      {favourites.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 py-20 text-center">
          <Heart className="h-10 w-10 text-slate-300" />
          <p className="mt-4 text-[17px] font-semibold text-slate-700">No favourite products yet</p>
          <p className="mt-1.5 max-w-sm text-[14px] text-slate-500">
            Tap the heart icon on any product to save it here for later.
          </p>
          <Link
            href="/"
            className="mt-6 rounded-xl bg-[#2563EB] px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-blue-700"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {favourites.map((item) => (
            <div
              key={item.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_2px_12px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(37,99,235,0.14)]"
            >
              <div className="relative overflow-hidden bg-slate-100">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="h-[200px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <button
                  type="button"
                  onClick={() => removeFavourite(item.id)}
                  aria-label={`Remove ${item.name} from favourites`}
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm transition hover:scale-110"
                >
                  <Heart className="h-4.5 w-4.5 fill-rose-500 text-rose-500" />
                </button>
              </div>

              <div className="flex flex-1 flex-col gap-1.5 p-4">
                <span className="text-[12px] font-semibold uppercase tracking-wide text-blue-600">
                  {item.category}
                </span>
                <h3 className="line-clamp-2 text-[16px] font-semibold leading-snug text-slate-900">
                  {item.name}
                </h3>
                <p className="text-[16px] font-bold text-slate-950">{item.priceDisplay}</p>

                <div className="mt-auto flex flex-col gap-2 pt-3">
                  <Link
                    href={item.route}
                    className="rounded-xl bg-[#2563EB] py-2.5 text-center text-[14px] font-semibold text-white transition hover:bg-blue-700"
                  >
                    View Product
                  </Link>
                  <div className="flex items-center gap-2">
                    <QuickAddToCartButton
                      productId={item.id}
                      slug={item.slug}
                      category={item.category}
                      productName={item.name}
                      price={parsePriceString(item.priceDisplay)}
                      quantity={1}
                      image={item.imageUrl}
                      label="Move to Cart"
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2 text-[13px] font-semibold text-slate-600 transition hover:border-blue-300 hover:text-blue-700"
                    />
                    <button
                      type="button"
                      onClick={() => removeFavourite(item.id)}
                      aria-label={`Remove ${item.name} from favourites`}
                      className="flex h-9 w-9 flex-none items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-rose-300 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
