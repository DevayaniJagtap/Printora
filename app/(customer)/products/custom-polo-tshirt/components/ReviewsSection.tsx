'use client';

import { useState } from 'react';
import { SlidersHorizontal, Star } from 'lucide-react';
import type { Review } from '../customPoloData';

type ReviewsSectionProps = {
  average: number;
  total: number;
  distribution: { rating: number; count: number }[];
  fit: Record<'Loose' | 'Just Right' | 'Tight', number>;
  reviews: Review[];
};

export default function ReviewsSection({
  average,
  total,
  distribution,
  fit,
  reviews,
}: ReviewsSectionProps) {
  const [filter, setFilter] = useState<number | 'all'>('all');

  const filteredReviews = filter === 'all' ? reviews : reviews.filter((review) => review.rating === filter);

  const fitTotal = fit.Loose + fit['Just Right'] + fit.Tight;

  return (
    <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Customer feedback</p>
      <h2 className="mt-2 text-2xl font-semibold text-slate-950">Reviews</h2>

      <div className="mt-6 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[1.75rem] bg-slate-50 p-6">
          <div className="flex items-end gap-4">
            <span className="text-5xl font-semibold text-slate-950">{average.toFixed(1)}</span>
            <div className="pb-1">
              <div className="flex items-center gap-1 text-amber-400">
                {[1, 2, 3, 4, 5].map((item) => (
                  <Star key={item} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-2 text-sm text-slate-600">Based on {total} reviews</p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {distribution.map((item) => {
              const width = `${(item.count / total) * 100}%`;

              return (
                <div key={item.rating} className="grid grid-cols-[56px_1fr_48px] items-center gap-3 text-sm text-slate-600">
                  <span>{item.rating} star</span>
                  <div className="h-2 overflow-hidden rounded-full bg-blue-100">
                    <div className="h-full rounded-full bg-blue-600" style={{ width }} />
                  </div>
                  <span className="text-right">{item.count}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-6 rounded-3xl border border-blue-100 bg-white p-5">
            <p className="text-sm font-semibold text-slate-900">Fit summary</p>
            <div className="mt-4 space-y-3">
              {(['Loose', 'Just Right', 'Tight'] as const).map((label) => (
                <div key={label}>
                  <div className="mb-2 flex items-center justify-between text-sm text-slate-600">
                    <span>{label}</span>
                    <span>{Math.round((fit[label] / fitTotal) * 100)}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-blue-100">
                    <div className="h-full rounded-full bg-sky-500" style={{ width: `${(fit[label] / fitTotal) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-3 rounded-[1.75rem] bg-slate-50 p-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
              <SlidersHorizontal className="h-4 w-4 text-blue-600" />
              Filters
            </div>
            {['all', 5, 4, 3, 2, 1].map((option) => {
              const isActive = option === filter;
              const label = option === 'all' ? 'All ratings' : `${option} star`;

              return (
                <button
                  key={String(option)}
                  type="button"
                  onClick={() => setFilter(option as number | 'all')}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                      : 'bg-white text-slate-700 hover:bg-blue-50'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="space-y-4">
            {filteredReviews.map((review) => (
              <article key={review.id} className="rounded-[1.75rem] border border-blue-100 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-slate-950">{review.name}</h3>
                      {review.verified ? (
                        <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                          Verified Buyer
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-sm text-slate-500">{review.date}</p>
                  </div>
                  <div className="rounded-full bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-700">
                    {review.rating}.0 / 5
                  </div>
                </div>

                <p className="mt-4 text-lg font-semibold text-slate-950">{review.title}</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">{review.body}</p>

                <div className="mt-4 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  Fit: {review.fit}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
