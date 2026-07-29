'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';
import type { Review } from '../embroideredLaptopBagData';

interface ELBReviewsProps {
  average:      number;
  total:        number;
  distribution: { rating: number; count: number }[];
  reviews:      Review[];
}

export default function ELBReviews({ average, total, distribution, reviews }: ELBReviewsProps) {
  const [filter, setFilter] = useState<number | 'all'>('all');
  const [sort,   setSort]   = useState<'newest' | 'highest' | 'lowest'>('newest');

  const filtered = reviews
    .filter((r) => filter === 'all' || r.rating === filter)
    .sort((a, b) => {
      if (sort === 'highest') return b.rating - a.rating;
      if (sort === 'lowest')  return a.rating - b.rating;
      return 0;
    });

  return (
    <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Customer feedback</p>
      <h2 className="mt-2 text-2xl font-semibold text-slate-950">Reviews</h2>

      <div className="mt-6 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">

        {/* Summary */}
        <div className="space-y-5">
          <div className="rounded-[1.75rem] bg-slate-50 p-6">
            <div className="flex items-end gap-4">
              <span className="text-5xl font-semibold text-slate-950">{average.toFixed(1)}</span>
              <div className="pb-1">
                <div className="flex items-center gap-1 text-amber-400">
                  {[1,2,3,4,5].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="mt-2 text-sm text-slate-600">Based on {total} reviews</p>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              {distribution.map((item) => (
                <div key={item.rating} className="grid grid-cols-[56px_1fr_48px] items-center gap-3 text-sm text-slate-600">
                  <span>{item.rating} star</span>
                  <div className="h-2 overflow-hidden rounded-full bg-blue-100">
                    <div className="h-full rounded-full bg-blue-600" style={{ width: `${(item.count / total) * 100}%` }} />
                  </div>
                  <span className="text-right">{item.count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-blue-100 bg-white p-5">
            <p className="text-sm font-semibold text-slate-900">Filter reviews</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {(['all', 5, 4, 3, 2, 1] as const).map((opt) => {
                const isActive = filter === opt;
                return (
                  <button
                    key={String(opt)}
                    type="button"
                    onClick={() => setFilter(opt)}
                    className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${
                      isActive ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-blue-50'
                    }`}
                  >
                    {opt === 'all' ? 'All' : `${opt} ★`}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Review list */}
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-slate-500">{filtered.length} review{filtered.length !== 1 ? 's' : ''}</p>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="rounded-xl border border-slate-200 bg-white py-1.5 pl-3 pr-8 text-sm text-slate-700 outline-none focus:border-blue-400"
            >
              <option value="newest">Most recent</option>
              <option value="highest">Highest rated</option>
              <option value="lowest">Lowest rated</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <p className="rounded-2xl bg-slate-50 p-5 text-sm text-slate-500">No reviews match this filter.</p>
          ) : (
            filtered.map((r) => (
              <article key={r.id} className="rounded-[1.75rem] border border-blue-50 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                      {r.name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{r.name}</p>
                      <p className="text-xs text-slate-400">{r.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {[1,2,3,4,5].map((i) => (
                      <Star key={i} className={`h-3.5 w-3.5 ${i <= r.rating ? 'fill-current' : 'text-slate-200'}`} />
                    ))}
                  </div>
                </div>

                <h3 className="mt-3 text-sm font-semibold text-slate-900">{r.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{r.body}</p>

                <div className="mt-3 flex flex-wrap items-center gap-3">
                  {r.verified && (
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                      ✓ Verified Purchase
                    </span>
                  )}
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] text-slate-500">
                    Quality: {r.fit}
                  </span>
                </div>

                {r.careResponse && (
                  <div className="mt-3 rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800">
                    <span className="font-semibold">Printora: </span>{r.careResponse}
                  </div>
                )}
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
