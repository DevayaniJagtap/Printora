'use client';

import { motion } from 'framer-motion';

const BRANDS = [
  'TechSpark Solutions',
  'Bloom Hospitality Group',
  'FitZone Gym Network',
  'Sunrise Healthcare',
  'RedLine Retail Chain',
  'Greenleaf Schools',
  'Blue Horizon Events',
  'Crest Financial Services',
  'NexaLogix Systems',
  'PureLeaf Wellness',
  'Atlas Construction Co.',
  'Meridian Hotels India',
];

export default function BrandSlider() {
  const doubled = [...BRANDS, ...BRANDS];

  return (
    <section className="border-y border-slate-200 bg-white py-14">
      <div className="mb-8 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-500">
          Trusted by leading businesses across India
        </p>
      </div>

      {/* Auto-scrolling marquee — no JS, pure CSS via Framer */}
      <div className="overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="flex w-max gap-8"
        >
          {doubled.map((brand, i) => (
            <div
              key={`${brand}-${i}`}
              className="flex h-12 min-w-max items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-6 text-[14px] font-semibold text-slate-500"
            >
              {brand}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
