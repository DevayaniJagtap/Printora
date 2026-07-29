'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { GalleryImage } from '../embroideredLaptopBagData';
import FavouriteButton from '@/components/favourites/FavouriteButton';
import type { FavouriteItem } from '@/components/favourites/FavouritesContext';

export default function ELBGallery({ images, favouriteItem }: { images: GalleryImage[]; favouriteItem: FavouriteItem }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => setActiveIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <div className="space-y-3">
      {/* ── Main image ── */}
      <div className="group relative h-[380px] overflow-hidden rounded-[2rem] border border-blue-100 bg-slate-50 sm:h-[460px]">
        <Image
          key={activeIndex}
          src={images[activeIndex].src}
          alt={images[activeIndex].alt}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 55vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Wishlist */}
        <FavouriteButton
          product={favouriteItem}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm transition hover:scale-105"
          iconClassName="h-4.5 w-4.5"
          inactiveIconClassName="text-slate-500"
        />

        {/* Prev / Next */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous image"
          className="absolute left-3 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-xl text-slate-700 shadow-md transition hover:bg-white hover:text-blue-600"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next image"
          className="absolute right-3 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-xl text-slate-700 shadow-md transition hover:bg-white hover:text-blue-600"
        >
          ›
        </button>

        {/* Dot indicators */}
        <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-label={`View image ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === activeIndex ? 'w-6 bg-blue-600' : 'w-2 bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>

      {/* ── Thumbnail strip ── */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {images.map((img, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActiveIndex(i)}
            aria-label={`View image ${i + 1}`}
            className={`relative h-20 w-20 flex-none overflow-hidden rounded-2xl border-2 transition ${
              i === activeIndex
                ? 'border-blue-500 shadow-md shadow-blue-100'
                : 'border-blue-100 opacity-70 hover:opacity-100'
            }`}
          >
            <Image src={img.src} alt={img.alt} fill sizes="80px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
