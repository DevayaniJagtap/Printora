import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { RecentlyViewedItem } from '@/lib/recentlyViewed';

function formatMoney(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export default function RecentlyViewedCard({ item }: { item: RecentlyViewedItem }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white transition hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(15,23,42,0.10)]">
      <Link href={item.route} className="block aspect-square w-full overflow-hidden bg-slate-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-0.5 p-3">
        <span className="text-[10.5px] font-semibold uppercase tracking-wide text-blue-600">{item.category}</span>
        <Link href={item.route} className="line-clamp-2 text-[13px] font-semibold leading-snug text-slate-900 hover:text-blue-700">
          {item.title}
        </Link>
        <p className="mt-0.5 text-[14px] font-bold text-slate-950">{formatMoney(item.price)}</p>
        <Link
          href={item.route}
          className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 py-2 text-[12px] font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
        >
          View Product
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
