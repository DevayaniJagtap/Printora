'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { GalleryImage } from '../visitingCardsData';
import FavouriteButton from '@/components/favourites/FavouriteButton';
import type { FavouriteItem } from '@/components/favourites/FavouritesContext';

export default function VCGallery({ images, favouriteItem }: { images: GalleryImage[]; favouriteItem: FavouriteItem }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = images[activeIndex];

  const prev = () => setActiveIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <div className="space-y-4">
      {/* Main image */}
      <div className="group relative overflow-hidden rounded-[2rem] border border-blue-100 bg-white shadow-[0_20px_60px_rgba(37,99,235,0.12)]">
        <div className="relative h-[360px] w-full sm:h-[480px]">
          <Image
            key={activeIndex}
            src={active.src}
            alt={active.alt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 55vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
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
          onClick={prev}
          aria-label="Previous image"
          className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-blue-100 bg-white/95 p-3 text-slate-700 shadow-lg transition hover:border-blue-300 hover:text-blue-700"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next image"
          className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-blue-100 bg-white/95 p-3 text-slate-700 shadow-lg transition hover:border-blue-300 hover:text-blue-700"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-4 gap-3">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setActiveIndex(i)}
            className={`overflow-hidden rounded-2xl border bg-white p-1.5 transition ${
              i === activeIndex
                ? 'border-blue-500 ring-2 ring-blue-200 shadow-md'
                : 'border-blue-100 hover:border-blue-300'
            }`}
          >
            <div className="relative h-16 w-full overflow-hidden rounded-xl bg-slate-50">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
