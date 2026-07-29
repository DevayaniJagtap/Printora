import Link from 'next/link';
import type { RecommendedProduct } from '@/lib/recommendations';

function formatMoney(amount: number, currency: string): string {
  const symbol = currency === 'INR' ? '₹' : `${currency} `;
  return `${symbol}${amount.toLocaleString('en-IN')}`;
}

export default function ProductMiniCard({ product }: { product: RecommendedProduct }) {
  return (
    <Link
      href={product.route}
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white transition hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(15,23,42,0.10)]"
    >
      <div className="aspect-square w-full overflow-hidden bg-slate-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col gap-0.5 p-3">
        <span className="text-[10.5px] font-semibold uppercase tracking-wide text-blue-600">{product.category}</span>
        <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-slate-900">{product.name}</p>
        <p className="mt-0.5 text-[14px] font-bold text-slate-950">{formatMoney(product.price, product.currency)}</p>
      </div>
    </Link>
  );
}
