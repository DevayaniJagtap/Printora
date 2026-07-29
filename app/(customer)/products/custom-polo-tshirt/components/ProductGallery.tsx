'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { GalleryImage } from '../customPoloData';
import FavouriteButton from '@/components/favourites/FavouriteButton';
import type { FavouriteItem } from '@/components/favourites/FavouritesContext';

type ProductGalleryProps = {
  images: GalleryImage[];
  favouriteItem: FavouriteItem;
};

export default function ProductGallery({ images, favouriteItem }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex];

  const goPrevious = () => setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const goNext = () => setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-[2rem] border border-blue-100 bg-white shadow-[0_20px_60px_rgba(37,99,235,0.12)]">
        <div className="relative h-[360px] w-full sm:h-[480px]">
          <Image
            src={activeImage.src}
            alt={activeImage.alt}
            fill
            className="relative object-cover"
            sizes="(max-width: 640px) 100vw, 50vw"
          />
        </div>
        <FavouriteButton
          product={favouriteItem}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm transition hover:scale-105"
          iconClassName="h-4.5 w-4.5"
          inactiveIconClassName="text-slate-500"
        />
        <button
          type="button"
          onClick={goPrevious}
          className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-blue-100 bg-white/95 p-3 text-slate-700 shadow-lg transition hover:border-blue-300 hover:text-blue-700"
          aria-label="Previous image"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={goNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-blue-100 bg-white/95 p-3 text-slate-700 shadow-lg transition hover:border-blue-300 hover:text-blue-700"
          aria-label="Next image"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {images.map((image, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={image.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`overflow-hidden rounded-3xl border bg-white p-2 text-left shadow-sm transition ${
                isActive
                  ? 'border-blue-500 ring-2 ring-blue-200'
                  : 'border-blue-100 hover:border-blue-300 hover:shadow-md'
              }`}
            >
              <div className="relative h-24 w-full overflow-hidden rounded-2xl bg-slate-50">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="rounded-2xl object-cover"
                  sizes="(max-width: 640px) 50vw, 15vw"
                />
              </div>
              <p className="mt-2 line-clamp-2 px-1 text-xs leading-5 text-slate-600">{image.alt}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
