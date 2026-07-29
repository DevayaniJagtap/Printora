'use client';

import { useState } from 'react';
import { ChevronDown, Minus, Plus } from 'lucide-react';
import { features, specifications, sizeMetrics, sizeTableRows, faqs } from '../embroideredLaptopBagData';

type TabId = 'features' | 'specifications' | 'sizes' | 'faq';

const tabs: { id: TabId; label: string; intro: string }[] = [
  {
    id:    'features',
    label: 'Features',
    intro: 'A premium embroidered laptop bag engineered for daily professional use and corporate gifting programmes.',
  },
  {
    id:    'specifications',
    label: 'Specifications',
    intro: 'Complete material, construction and branding specifications for confident sourcing and artwork preparation.',
  },
  {
    id:    'sizes',
    label: 'Sizes',
    intro: 'Bag dimensions, laptop sleeve capacity and production tolerances for planning your embroidery zone.',
  },
  {
    id:    'faq',
    label: 'FAQ',
    intro: 'Common questions about ordering, branding, delivery and product specifications.',
  },
];

/* ── FAQ accordion — self-contained so it resets when tab changes ── */
function FAQAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div className="divide-y divide-blue-50">
      {faqs.map((faq, i) => {
        const isOpen = openIdx === i;
        return (
          <div key={faq.question}>
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : i)}
              className="flex w-full items-start justify-between gap-4 py-4 text-left"
            >
              <span
                className={`text-[15px] font-medium leading-snug transition-colors ${
                  isOpen ? 'text-blue-600' : 'text-slate-800'
                }`}
              >
                {faq.question}
              </span>
              <span
                className={`mt-0.5 flex-none transition-colors ${
                  isOpen ? 'text-blue-600' : 'text-slate-400'
                }`}
              >
                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>
            {isOpen && (
              <p className="pb-4 text-[14px] leading-7 text-slate-500">{faq.answer}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ── Tab content panel ─────────────────────────────────────────── */
function TabContent({ id }: { id: TabId }) {
  return (
    <div className="mt-6">

      {id === 'features' && (
        <div className="grid gap-3 md:grid-cols-2">
          {features.map((feat) => (
            <div
              key={feat}
              className="rounded-2xl border border-white bg-white px-4 py-4 text-sm leading-6 text-slate-700 shadow-sm"
            >
              {feat}
            </div>
          ))}
        </div>
      )}

      {id === 'specifications' && (
        <dl className="grid gap-3 md:grid-cols-2">
          {specifications.map(({ label, value }) => (
            <div key={label} className="rounded-2xl border border-white bg-white px-4 py-4 shadow-sm">
              <dt className="text-sm font-semibold text-slate-900">{label}</dt>
              <dd className="mt-2 text-sm leading-6 text-slate-600">{value}</dd>
            </div>
          ))}
        </dl>
      )}

      {id === 'sizes' && (
        <div className="space-y-6">
          {/* Metric summary cards */}
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            {sizeMetrics.map(({ label, value }) => (
              <div
                key={label}
                className="rounded-2xl border border-white bg-white px-4 py-5 text-center shadow-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                  {label}
                </p>
                <p className="mt-2 text-2xl font-bold text-blue-700">{value}</p>
              </div>
            ))}
          </div>

          {/* Size table */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Dimension
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Value
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Tolerance
                  </th>
                </tr>
              </thead>
              <tbody>
                {sizeTableRows.map(({ spec, value, tolerance }, idx) => (
                  <tr
                    key={spec}
                    className={`border-b border-slate-100 last:border-b-0 transition-colors hover:bg-blue-50/40 ${
                      idx % 2 === 1 ? 'bg-slate-50/40' : 'bg-white'
                    }`}
                  >
                    <td className="px-4 py-3 font-medium text-slate-700">{spec}</td>
                    <td className="px-4 py-3 text-center font-bold text-blue-700">{value}</td>
                    <td className="px-4 py-3 text-center text-slate-500">{tolerance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs leading-5 text-slate-400">
            All measurements are approximate. Production tolerances of ±1 cm apply per batch.
          </p>
        </div>
      )}

      {id === 'faq' && <FAQAccordion />}

    </div>
  );
}

/* ── Main component ─────────────────────────────────────────────── */
export default function ELBDetailsTabs() {
  const [activeTab, setActiveTab] = useState<TabId>('features');

  return (
    <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
      {/* Tab pills */}
      <div className="flex flex-wrap gap-3">
        {tabs.map(({ id, label }) => {
          const isActive = id === activeTab;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                isActive
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                  : 'bg-blue-50 text-blue-800 hover:bg-blue-100'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Desktop — single panel */}
      <div className="mt-6 hidden lg:block">
        {tabs
          .filter((t) => t.id === activeTab)
          .map((t) => (
            <div key={t.id} className="rounded-[1.75rem] bg-slate-50 p-6">
              <h2 className="text-2xl font-semibold text-slate-950">{t.label}</h2>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{t.intro}</p>
              <TabContent id={t.id} />
            </div>
          ))}
      </div>

      {/* Mobile — accordion */}
      <div className="mt-6 space-y-4 lg:hidden">
        {tabs.map((t, i) => (
          <details
            key={t.id}
            className="rounded-[1.5rem] border border-blue-100 bg-slate-50 p-5"
            open={i === 0}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-lg font-semibold text-slate-950">
              {t.label}
              <ChevronDown className="h-5 w-5 flex-none text-blue-600" />
            </summary>
            <p className="mt-3 text-sm leading-7 text-slate-600">{t.intro}</p>
            <TabContent id={t.id} />
          </details>
        ))}
      </div>
    </section>
  );
}
