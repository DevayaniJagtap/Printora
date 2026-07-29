'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';

export type ProductCarouselItem = {
  id: string;
  title: string;
  price: string;
  imageUrl: string;
  subtitle?: string;
};

type ProductCarouselProps = {
  title: string;
  eyebrow?: string;
  items: ProductCarouselItem[];
};

export default function ProductCarousel({ title, eyebrow, items }: ProductCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: 'left' | 'right') => {
    const element = scrollRef.current;

    if (!element) {
      return;
    }

    const amount = element.clientWidth * 0.8;
    element.scrollBy({
      left: direction === 'right' ? amount : -amount,
      behavior: 'smooth',
    });
  };

  return (
    <section className="space-y-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          {eyebrow ? (
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#2563EB]">{eyebrow}</p>
          ) : null}
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">{title}</h2>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={() => scrollByAmount('left')}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-blue-100 bg-white text-slate-700 shadow-[0_4px_14px_rgba(15,23,42,0.06)] transition hover:border-blue-300 hover:text-[#2563EB]"
            aria-label={`Scroll ${title} left`}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount('right')}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-blue-100 bg-white text-slate-700 shadow-[0_4px_14px_rgba(15,23,42,0.06)] transition hover:border-blue-300 hover:text-[#2563EB]"
            aria-label={`Scroll ${title} right`}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <article
            key={item.id}
            className="group relative min-w-[220px] max-w-[220px] flex-none cursor-pointer snap-start rounded-xl border border-slate-200 bg-white shadow-[0_4px_18px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(37,99,235,0.12)] sm:min-w-[230px] sm:max-w-[230px] lg:min-w-[210px] lg:max-w-[210px] xl:min-w-[200px] xl:max-w-[200px]"
          >
            <button
              type="button"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-slate-700 shadow-[0_8px_20px_rgba(15,23,42,0.08)] transition hover:text-[#2563EB]"
              aria-label={`Add ${item.title} to wishlist`}
            >
              <Heart className="h-5 w-5" />
            </button>

            <div className="relative h-[240px] overflow-hidden rounded-t-xl bg-slate-50">
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 220px, (max-width: 1024px) 230px, 200px"
              />
            </div>

            <div className="space-y-1.5 px-4 py-3">
              <h3 className="line-clamp-2 min-h-[3rem] text-[15px] font-semibold leading-6 text-slate-950">
                {item.title}
              </h3>
              <p className="text-[15px] font-semibold text-[#2563EB]">{item.price}</p>
              {item.subtitle ? (
                <p className="line-clamp-2 min-h-[2.5rem] text-sm leading-5 text-slate-500">{item.subtitle}</p>
              ) : null}
            </div>
          </article>
        ))}
      </div>

      <div className="flex items-center justify-center gap-3 md:hidden">
        <button
          type="button"
          onClick={() => scrollByAmount('left')}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-100 bg-white text-slate-700 shadow-[0_4px_14px_rgba(15,23,42,0.06)] transition hover:border-blue-300 hover:text-[#2563EB]"
          aria-label={`Scroll ${title} left`}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => scrollByAmount('right')}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-100 bg-white text-slate-700 shadow-[0_4px_14px_rgba(15,23,42,0.06)] transition hover:border-blue-300 hover:text-[#2563EB]"
          aria-label={`Scroll ${title} right`}
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
