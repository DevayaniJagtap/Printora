'use client';

import { motion } from 'framer-motion';

const COLORS = [
  { name: 'Navy Blue',     hex: '#1E3A5F' },
  { name: 'Royal Blue',    hex: '#2563EB' },
  { name: 'Sky Blue',      hex: '#38BDF8' },
  { name: 'Teal',          hex: '#0D9488' },
  { name: 'Forest Green',  hex: '#166534' },
  { name: 'Olive',         hex: '#6B7B2C' },
  { name: 'Slate Grey',    hex: '#475569' },
  { name: 'Charcoal',      hex: '#1E293B' },
  { name: 'Midnight Black', hex: '#0F172A' },
  { name: 'Pure White',    hex: '#F8FAFC', border: true },
  { name: 'Ivory',         hex: '#FEFCE8', border: true },
  { name: 'Cream',         hex: '#FEF3C7', border: true },
  { name: 'Burgundy',      hex: '#7F1D1D' },
  { name: 'Crimson Red',   hex: '#DC2626' },
  { name: 'Coral',         hex: '#F87171' },
  { name: 'Tangerine',     hex: '#F97316' },
  { name: 'Golden Amber',  hex: '#F59E0B' },
  { name: 'Lavender',      hex: '#C4B5FD' },
  { name: 'Deep Violet',   hex: '#6D28D9' },
  { name: 'Dusty Rose',    hex: '#FDA4AF' },
];

export default function ColorPalette() {
  return (
    <section className="bg-[#F8FAFC] py-20">
      <div className="mx-auto max-w-[1700px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-blue-600">Colour Options</p>
          <h2 className="mt-2 text-[34px] font-extrabold tracking-[-0.02em] text-slate-950 sm:text-[40px]">
            20 Standard Colours — Custom on Request
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[16px] text-slate-500">
            Our 20 in-stock colours ship in 5–7 days. Need a Pantone match? Our custom dyeing service matches any swatch to within ±2 ΔE.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4">
          {COLORS.map((color, i) => (
            <motion.div
              key={color.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.4, delay: i * 0.04, ease: 'easeOut' }}
              className="group flex flex-col items-center gap-2"
            >
              <div
                className="h-14 w-14 rounded-2xl shadow-md ring-2 ring-transparent transition group-hover:ring-slate-400 sm:h-16 sm:w-16"
                style={{
                  backgroundColor: color.hex,
                  border: color.border ? '1.5px solid #CBD5E1' : 'none',
                }}
                title={color.name}
              />
              <span className="max-w-[70px] text-center text-[10px] leading-tight text-slate-500">
                {color.name}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <div className="rounded-xl border border-blue-200 bg-blue-50 px-6 py-3 text-center">
            <p className="text-[13px] font-semibold text-blue-800">Need a specific Pantone, HEX, or CMYK colour?</p>
            <p className="mt-0.5 text-[12px] text-blue-600">Our custom dyeing service matches any shade for orders of 100+ pieces.</p>
          </div>
          <button
            type="button"
            className="rounded-xl bg-[#2563EB] px-6 py-3 text-[14px] font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Request Custom Colour
          </button>
        </motion.div>
      </div>
    </section>
  );
}
