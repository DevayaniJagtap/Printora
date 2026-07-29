'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { DetailTab } from '../customPoloData';

export default function ProductDetailTabs({ tabs }: { tabs: DetailTab[] }) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id);

  return (
    <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap gap-3">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                isActive
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                  : 'bg-blue-50 text-blue-800 hover:bg-blue-100'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 hidden lg:block">
        {tabs
          .filter((tab) => tab.id === activeTab)
          .map((tab) => (
            <div key={tab.id} className="rounded-[1.75rem] bg-slate-50 p-6">
              <h2 className="text-2xl font-semibold text-slate-950">{tab.label}</h2>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{tab.intro}</p>
              <TabContent tab={tab} />
            </div>
          ))}
      </div>

      <div className="mt-6 space-y-4 lg:hidden">
        {tabs.map((tab) => (
          <details key={tab.id} className="rounded-[1.5rem] border border-blue-100 bg-slate-50 p-5" open={tab.id === tabs[0].id}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-lg font-semibold text-slate-950">
              {tab.label}
              <ChevronDown className="h-5 w-5 text-blue-600" />
            </summary>
            <p className="mt-3 text-sm leading-7 text-slate-600">{tab.intro}</p>
            <TabContent tab={tab} />
          </details>
        ))}
      </div>
    </section>
  );
}

const sizeTableSizes = ['S', 'M', 'L', 'XL', '2XL'];
const sizeTableRows = [
  { label: 'Size (in/cm)', values: ['36/91.4', '38/96.5', '40/101.6', '42/106.7', '44/111.8'] },
  { label: 'Full Chest (in/cm)', values: ['38/96.5', '40/101.6', '42/106.7', '44/111.8', '46/116.8'] },
  { label: 'Length (in/cm)', values: ['26/66', '27/68.6', '28/71.1', '29/73.7', '30/76.2'] },
  { label: 'Across Shoulder (in/cm)', values: ['15.75/40', '17.1/43.4', '17.7/45', '18.9/48', '19.3/49'] },
  { label: 'Sleeve Length (in/cm)', values: ['8.3/21.1', '8.3/21.1', '8.3/21.1', '8.7/22.1', '9.1/23.1'] },
  { label: 'Tolerance', values: ['(+/-) 5%', '(+/-) 5%', '(+/-) 5%', '(+/-) 5%', '(+/-) 5%'], isMuted: true },
];

function TabContent({ tab }: { tab: DetailTab }) {
  return (
    <div className="mt-6">
      {tab.bullets ? (
        <div className="grid gap-3 md:grid-cols-2">
          {tab.bullets.map((bullet) => (
            <div key={bullet} className="rounded-2xl border border-white bg-white px-4 py-4 text-sm leading-6 text-slate-700 shadow-sm">
              {bullet}
            </div>
          ))}
        </div>
      ) : null}

      {tab.id === 'sizes' ? (
        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[480px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Measurement
                </th>
                {sizeTableSizes.map((size) => (
                  <th key={size} className="px-4 py-3 text-center text-sm font-bold text-blue-700">
                    {size}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sizeTableRows.map((row, idx) => (
                <tr
                  key={row.label}
                  className={`border-b border-slate-100 last:border-b-0 transition-colors hover:bg-blue-50/40 ${
                    idx % 2 === 1 ? 'bg-slate-50/40' : 'bg-white'
                  }`}
                >
                  <td className={`px-4 py-3 font-medium ${row.isMuted ? 'text-slate-400' : 'text-slate-700'}`}>
                    {row.label}
                  </td>
                  {row.values.map((val, i) => (
                    <td key={i} className={`px-4 py-3 text-center ${row.isMuted ? 'text-slate-400' : 'text-slate-600'}`}>
                      {val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : tab.details ? (
        <dl className="grid gap-3 md:grid-cols-2">
          {tab.details.map((detail) => (
            <div key={detail.label} className="rounded-2xl border border-white bg-white px-4 py-4 shadow-sm">
              <dt className="text-sm font-semibold text-slate-900">{detail.label}</dt>
              <dd className="mt-2 text-sm leading-6 text-slate-600">{detail.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      {tab.faqs ? (
        <div className="space-y-3">
          {tab.faqs.map((faq) => (
            <details key={faq.question} className="rounded-2xl border border-white bg-white px-4 py-4 shadow-sm">
              <summary className="cursor-pointer list-none pr-6 text-sm font-semibold text-slate-900">{faq.question}</summary>
              <p className="mt-3 text-sm leading-6 text-slate-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      ) : null}
    </div>
  );
}
