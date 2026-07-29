'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

type TabId = 'features' | 'specifications' | 'design-guidelines' | 'faq';

const features = [
  'Full-colour printing on both front and back at no extra cost',
  'Five paper stock options from standard to ultra-premium 450 GSM',
  'Standard and rounded corner options for every order',
  'Digital proof reviewed and approved before every production run',
  'Minimum order of just 100 cards — ideal for trials and small teams',
  'Bulk order discounts scaling from 250 to 5000 units',
  'Consistent print quality across every card in your batch',
  'Fast turnaround with standard 3–5 day and same-day delivery options',
];

const specifications = [
  { label: 'Final dimensions',    value: '88.9 × 50.8 mm (3.5 × 2 in)' },
  { label: 'Bleed area',          value: '3 mm on all sides' },
  { label: 'Safe area',           value: '3 mm inside the trim edge' },
  { label: 'Standard GSM',        value: '350 GSM (Glossy / Matte)' },
  { label: 'Premium GSM',         value: '400 GSM (Glossy / Matte Laminated)' },
  { label: 'Premium Plus GSM',    value: '450 GSM (Glossy)' },
  { label: 'Print method',        value: 'Full-colour offset / digital print' },
  { label: 'Resolution required', value: '300 DPI minimum' },
  { label: 'Accepted formats',    value: 'PDF, PNG, JPG, SVG, AI' },
  { label: 'Corner options',      value: 'Standard square, Rounded (3 mm radius)' },
];

const designGuidelines = [
  { label: 'Keep text inside safe area',   value: 'Place all text and logos at least 3 mm from the trim edge to avoid clipping.' },
  { label: 'Extend background to bleed',   value: 'Extend background colours and images 3 mm beyond the trim line on all sides.' },
  { label: 'Minimum font size',            value: 'Use at least 6 pt font size for legibility at 300 DPI.' },
  { label: 'Colour mode',                  value: 'Use CMYK colour mode for accurate print colour matching.' },
  { label: 'Image resolution',             value: 'All embedded images must be at least 300 DPI at final print size.' },
  { label: 'Black text on light stock',    value: 'Use 100% black (K=100) for sharp fine text — avoid rich black for body copy.' },
];

const tabFaqs = [
  { q: 'How do I get started?',                  a: 'Select your paper stock, corners, and quantity, then click Browse Designs or Upload Design. A digital proof is reviewed before production.' },
  { q: 'What size are the cards?',               a: 'Standard visiting cards are 88.9 × 50.8 mm (3.5 × 2 inches), matching the international standard business card format.' },
  { q: 'Is back-side printing included?',        a: 'Yes — both front and back are printed at no additional cost in every order.' },
  { q: 'Which paper stock should I choose?',     a: 'Standard Glossy is great for colourful designs. Premium Matte Laminated gives a luxurious soft-touch feel. Premium Plus Glossy is the thickest option at 450 GSM.' },
  { q: 'What are rounded corners?',              a: 'A 3 mm radius cut that replaces the standard sharp corner, giving cards a contemporary and premium appearance.' },
  { q: 'Can I order a sample first?',            a: 'Yes — place a minimum order of 100 cards to evaluate quality before committing to a larger batch.' },
  { q: 'Is bulk support available?',             a: 'Absolutely. Orders of 1000+ units receive dedicated support, and per-card pricing drops significantly with volume.' },
  { q: 'What file formats are accepted?',        a: 'PDF, PNG, JPG, SVG, and AI are all accepted. Vector formats (PDF, SVG, AI) are recommended for the sharpest results.' },
];

const tabs: { id: TabId; label: string; intro: string }[] = [
  { id: 'features',          label: 'Features',           intro: 'Premium visiting cards built for first impressions — every detail from paper to finish is considered.' },
  { id: 'specifications',    label: 'Specifications',     intro: 'Technical print specifications for design file preparation and production reference.' },
  { id: 'design-guidelines', label: 'Design Guidelines',  intro: 'Follow these guidelines to ensure your artwork prints perfectly on every card.' },
  { id: 'faq',               label: 'FAQ',                intro: 'The most common questions about ordering, printing, and delivery — all answered.' },
];

export default function VCDetailTabs() {
  const [active, setActive] = useState<TabId>('features');

  return (
    <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
      {/* Pill tabs */}
      <div className="flex flex-wrap gap-3">
        {tabs.map(({ id, label }) => (
          <button key={id} type="button" onClick={() => setActive(id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${active === id ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'bg-blue-50 text-blue-800 hover:bg-blue-100'}`}>
            {label}
          </button>
        ))}
      </div>

      {/* Desktop */}
      <div className="mt-6 hidden lg:block">
        {tabs.filter(t => t.id === active).map(t => (
          <div key={t.id} className="rounded-[1.75rem] bg-slate-50 p-6">
            <h2 className="text-2xl font-semibold text-slate-950">{t.label}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{t.intro}</p>
            <TabContent id={t.id} />
          </div>
        ))}
      </div>

      {/* Mobile accordion */}
      <div className="mt-6 space-y-4 lg:hidden">
        {tabs.map((t, i) => (
          <details key={t.id} className="rounded-[1.5rem] border border-blue-100 bg-slate-50 p-5" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-lg font-semibold text-slate-950">
              {t.label} <ChevronDown className="h-5 w-5 flex-none text-blue-600" />
            </summary>
            <p className="mt-3 text-sm leading-7 text-slate-600">{t.intro}</p>
            <TabContent id={t.id} />
          </details>
        ))}
      </div>
    </section>
  );
}

function TabContent({ id }: { id: TabId }) {
  return (
    <div className="mt-6">
      {id === 'features' && (
        <div className="grid gap-3 md:grid-cols-2">
          {features.map(f => (
            <div key={f} className="rounded-2xl border border-white bg-white px-4 py-4 text-sm leading-6 text-slate-700 shadow-sm">{f}</div>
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

      {id === 'design-guidelines' && (
        <dl className="grid gap-3 md:grid-cols-2">
          {designGuidelines.map(({ label, value }) => (
            <div key={label} className="rounded-2xl border border-white bg-white px-4 py-4 shadow-sm">
              <dt className="text-sm font-semibold text-slate-900">{label}</dt>
              <dd className="mt-2 text-sm leading-6 text-slate-600">{value}</dd>
            </div>
          ))}
        </dl>
      )}

      {id === 'faq' && (
        <div className="space-y-3">
          {tabFaqs.map(({ q, a }) => (
            <details key={q} className="rounded-2xl border border-white bg-white px-4 py-4 shadow-sm">
              <summary className="cursor-pointer list-none pr-6 text-sm font-semibold text-slate-900">{q}</summary>
              <p className="mt-3 text-sm leading-6 text-slate-600">{a}</p>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}
