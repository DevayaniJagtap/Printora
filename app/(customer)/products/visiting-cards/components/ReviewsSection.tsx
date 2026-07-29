'use client';

import { useState } from 'react';
import { Search, SlidersHorizontal, Star } from 'lucide-react';
import type { VCReview } from '../visitingCardsData';

interface ReviewsSectionProps {
  average: number;
  total: number;
  distribution: { rating: number; count: number }[];
  reviews: VCReview[];
}

export default function ReviewsSection({ average, total, distribution, reviews }: ReviewsSectionProps) {
  const [filter, setFilter] = useState<number | 'all'>('all');
  const [search, setSearch]   = useState('');
  const [sort, setSort]       = useState<'newest' | 'highest' | 'lowest'>('newest');

  const shown = reviews
    .filter(r => filter === 'all' || r.rating === filter)
    .filter(r => !search.trim() || r.title.toLowerCase().includes(search.toLowerCase()) || r.body.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => sort === 'highest' ? b.rating - a.rating : sort === 'lowest' ? a.rating - b.rating : 0);

  return (
    <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Customer feedback</p>
      <h2 className="mt-2 text-2xl font-semibold text-slate-950">Reviews</h2>

      <div className="mt-6 grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        {/* Summary */}
        <div className="rounded-[1.75rem] bg-slate-50 p-6">
          <div className="flex items-end gap-4">
            <span className="text-5xl font-semibold text-slate-950">{average.toFixed(1)}</span>
            <div className="pb-1">
              <div className="flex gap-0.5 text-amber-400">{[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
              <p className="mt-2 text-sm text-slate-600">Based on {total.toLocaleString()} reviews</p>
            </div>
          </div>
          <div className="mt-6 space-y-3">
            {distribution.map(item => (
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

        {/* Reviews list */}
        <div className="space-y-5">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="Search reviews…" value={search} onChange={e => setSearch(e.target.value)}
              suppressHydrationWarning
              className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100" />
          </div>

          {/* Filter + sort bar */}
          <div className="flex flex-wrap items-center gap-3 rounded-[1.75rem] bg-slate-50 p-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
              <SlidersHorizontal className="h-4 w-4 text-blue-600" /> Filter
            </div>
            {(['all', 5, 4, 3, 2, 1] as const).map(opt => (
              <button key={String(opt)} type="button" onClick={() => setFilter(opt)}
                className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${opt === filter ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'bg-white text-slate-700 hover:bg-blue-50'}`}>
                {opt === 'all' ? 'All' : `${opt}★`}
              </button>
            ))}
            <select value={sort} onChange={e => setSort(e.target.value as typeof sort)}
              className="ml-auto rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 outline-none">
              <option value="newest">Most Recent</option>
              <option value="highest">Highest Rated</option>
              <option value="lowest">Lowest Rated</option>
            </select>
          </div>

          {/* Cards */}
          <div className="space-y-4">
            {shown.length === 0 && (
              <p className="rounded-2xl bg-slate-50 px-4 py-6 text-center text-sm text-slate-400">No reviews match your filter.</p>
            )}
            {shown.map(r => (
              <article key={r.id} className="rounded-[1.75rem] border border-blue-100 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-slate-950">{r.name}</h3>
                      {r.verified && <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">Verified Buyer</span>}
                    </div>
                    <p className="mt-1 text-sm text-slate-500">{r.date}</p>
                  </div>
                  <div className="rounded-full bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-700">{r.rating}.0 / 5</div>
                </div>
                <p className="mt-4 text-base font-semibold text-slate-950">{r.title}</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">{r.body}</p>
                {r.response && (
                  <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">Printora Customer Care</p>
                    <p className="mt-1 text-sm leading-6 text-slate-700">{r.response}</p>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
