import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { BreadcrumbItem } from '@/types/category-page';

export default function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[14px] text-slate-500">
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <span key={item.id} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 flex-none text-slate-400" />}
            {isLast ? (
              <span className="font-semibold text-slate-900">{item.label}</span>
            ) : (
              <Link href={item.href} className="transition hover:text-blue-600">
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
