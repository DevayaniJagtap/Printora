'use client';

import { useState } from 'react';
import type { SizeGuideSection as TSection } from '@/types/category-page';

export default function SizeGuideSection({ data }: { data: TSection }) {
  const [tab, setTab] = useState<'mens' | 'womens'>(
    data.mens ? 'mens' : 'womens'
  );

  const rows = tab === 'mens' ? data.mens : data.womens;

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-[1700px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-[32px] font-extrabold tracking-tight text-slate-950 sm:text-[38px]">
            {data.title}
          </h2>
          {data.subtitle && (
            <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-8 text-slate-600">
              {data.subtitle}
            </p>
          )}
        </div>

        {/* Tab switcher — only show if both genders have data */}
        {data.mens && data.womens && (
          <div className="mb-8 flex justify-center gap-2">
            {(['mens', 'womens'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`rounded-full px-6 py-2 text-[13px] font-semibold transition ${
                  tab === t
                    ? 'bg-[#2563EB] text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {t === 'mens' ? "Men's" : "Women's"}
              </button>
            ))}
          </div>
        )}

        {rows && rows.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <thead>
                <tr className="bg-[#2563EB]">
                  {['Size', 'Chest', 'Shoulder', 'Length', 'Sleeve'].map((h) => (
                    <th key={h} className="px-5 py-3.5 text-left text-[12px] font-bold uppercase tracking-[0.12em] text-white">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={row.size} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                    <td className="px-5 py-3.5 text-[14px] font-bold text-slate-900">{row.size}</td>
                    <td className="px-5 py-3.5 text-[14px] text-slate-700">{row.chest}</td>
                    <td className="px-5 py-3.5 text-[14px] text-slate-700">{row.shoulder}</td>
                    <td className="px-5 py-3.5 text-[14px] text-slate-700">{row.length}</td>
                    <td className="px-5 py-3.5 text-[14px] text-slate-700">{row.sleeve}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {data.tips && data.tips.length > 0 && (
          <ul className="mt-8 space-y-2">
            {data.tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-3 text-[14px] text-slate-600">
                <span className="mt-0.5 h-5 w-5 flex-none rounded-full bg-blue-100 text-center text-[10px] font-bold leading-5 text-blue-700">
                  {i + 1}
                </span>
                {tip}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
