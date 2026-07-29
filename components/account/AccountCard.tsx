import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';

export interface AccountCardLink {
  label: string;
  href?: string;
}

interface AccountCardProps {
  icon: LucideIcon;
  title: string;
  /** Omit when this card has no dedicated destination yet — renders as a plain (non-clickable) header. */
  href?: string;
  links: AccountCardLink[];
  /** Optional item-count badge, e.g. number of favourites or cart items. */
  badge?: number;
}

export default function AccountCard({ icon: Icon, title, href, links, badge }: AccountCardProps) {
  const header = (
    <div className="flex items-center gap-3">
      <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-blue-50 text-blue-600">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className={`text-[16px] font-bold text-slate-900 ${href ? 'hover:text-blue-700 hover:underline' : ''}`}>{title}</h3>
      {typeof badge === 'number' && badge > 0 && (
        <span className="ml-auto flex h-6 min-w-[24px] items-center justify-center rounded-full bg-[#2563EB] px-1.5 text-[12px] font-bold text-white">
          {badge}
        </span>
      )}
    </div>
  );

  return (
    <div className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.06)] transition hover:shadow-[0_8px_24px_rgba(15,23,42,0.10)]">
      {href ? <Link href={href}>{header}</Link> : header}

      <ul className="mt-4 flex flex-col gap-1.5 border-t border-slate-100 pt-4">
        {links.map((link) => (
          <li key={link.label}>
            {link.href ? (
              <Link href={link.href} className="text-[13.5px] text-slate-600 transition hover:text-blue-700 hover:underline">
                {link.label}
              </Link>
            ) : (
              <span className="text-[13.5px] text-slate-400">{link.label}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
