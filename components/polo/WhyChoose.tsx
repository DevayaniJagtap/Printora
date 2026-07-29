'use client';

import { motion } from 'framer-motion';
import {
  Award,
  Clock,
  Droplets,
  Globe,
  Headphones,
  Package,
  Palette,
  Ruler,
} from 'lucide-react';

const FEATURES = [
  {
    icon: Award,
    title: 'Premium Fabric Quality',
    body: 'We source from certified mills only. Every batch is lab-tested for colour-fastness, shrinkage, and GSM tolerance before printing begins.',
    accent: '#2563EB',
    bg: '#EFF6FF',
  },
  {
    icon: Palette,
    title: 'Colour Accuracy Guaranteed',
    body: 'Our 4-colour process calibration ensures your Pantone colours are matched to within ±2 ΔE — visible consistency across every garment in the batch.',
    accent: '#7C3AED',
    bg: '#F5F3FF',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    body: '5–7 business day production, with express 3-day options. We have an on-time delivery rate of 97.4% across 10,000+ corporate orders.',
    accent: '#059669',
    bg: '#ECFDF5',
  },
  {
    icon: Ruler,
    title: 'XS to 3XL Size Range',
    body: 'Mix and match sizes in a single order at no surcharge. Every size undergoes the same quality checks — no compromises at the extremes.',
    accent: '#D97706',
    bg: '#FFFBEB',
  },
  {
    icon: Package,
    title: 'Low MOQ — Just 10 Pieces',
    body: 'Start small and scale up. Bulk pricing kicks in from 50 pieces — the more you order, the better the rate, up to 40% off.',
    accent: '#DB2777',
    bg: '#FDF2F8',
  },
  {
    icon: Droplets,
    title: 'Wash-Proof Printing',
    body: 'Our screen printing and embroidery methods are tested to 60+ wash cycles with zero colour fade or thread pull — ideal for daily-use uniforms.',
    accent: '#0891B2',
    bg: '#ECFEFF',
  },
  {
    icon: Globe,
    title: 'Pan-India Delivery',
    body: 'We ship to 27,000+ pin codes across India via our courier network. Live tracking on every shipment, with metro delivery in 1–2 days.',
    accent: '#16A34A',
    bg: '#F0FDF4',
  },
  {
    icon: Headphones,
    title: 'Dedicated Account Manager',
    body: 'Every bulk order (50+ pieces) gets a dedicated account manager for artwork, approval, and production updates. No holding music, ever.',
    accent: '#DC2626',
    bg: '#FFF1F2',
  },
];

export default function WhyChoose() {
  return (
    <section className="bg-[#F8FAFC] py-20">
      <div className="mx-auto max-w-[1700px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-blue-600">Why Printora</p>
          <h2 className="mt-2 text-[34px] font-extrabold tracking-[-0.02em] text-slate-950 sm:text-[40px]">
            The Standard Other Printers Copy
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[16px] text-slate-500">
            We have spent 8 years perfecting the craft of custom polo printing for Indian businesses — here is what that means for you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
            >
              <div
                className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl"
                style={{ background: f.bg }}
              >
                <f.icon className="h-5 w-5" style={{ color: f.accent }} />
              </div>
              <h3 className="text-[15px] font-bold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-[13px] leading-6 text-slate-500">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
