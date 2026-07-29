import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { BreadcrumbItem } from '../customPoloData';

export default function ProductBreadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="rounded-full border border-blue-100 bg-white/90 px-5 py-3 shadow-sm backdrop-blur">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={item.href} className="flex items-center gap-2">
              {isLast ? (
                <span className="font-semibold text-blue-900">{item.label}</span>
              ) : (
                <Link href={item.href} className="transition hover:text-blue-700">
                  {item.label}
                </Link>
              )}
              {!isLast ? <ChevronRight className="h-4 w-4 text-blue-300" /> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
