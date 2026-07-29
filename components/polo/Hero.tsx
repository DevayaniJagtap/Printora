'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Shield, Sparkles, Star, Truck, Zap } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.11, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const trustBadges = [
  { icon: Star,   text: 'Rated 4.9/5 by 5,000+ brands' },
  { icon: Truck,  text: 'Pan-India delivery in 5–7 days' },
  { icon: Shield, text: '100% quality guarantee' },
];

const stats = [
  { value: '10,000+', label: 'Orders Delivered' },
  { value: '500+',    label: 'Corporate Clients' },
  { value: '48 hrs',  label: 'Sample Turnaround' },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#f0f7ff] to-[#e3efff] pb-20 pt-12">
      {/* Decorative background blobs */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[580px] w-[580px] rounded-full bg-blue-200/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -left-28 h-[420px] w-[420px] rounded-full bg-amber-100/35 blur-3xl" />
      <div className="pointer-events-none absolute left-1/3 top-0 h-[300px] w-[300px] rounded-full bg-sky-100/40 blur-2xl" />

      <div className="relative mx-auto max-w-[1700px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* ── Left: Copy ───────────────────────────── */}
          <div className="max-w-[600px]">
            <motion.div
              custom={0} variants={fadeUp} initial="hidden" animate="visible"
              className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-700 shadow-sm backdrop-blur-sm"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Premium Custom Apparel
            </motion.div>

            <motion.h1
              custom={1} variants={fadeUp} initial="hidden" animate="visible"
              className="mt-5 text-[42px] font-extrabold leading-[1.05] tracking-[-0.02em] text-slate-950 sm:text-[54px] lg:text-[58px]"
            >
              Custom{' '}
              <span className="bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] bg-clip-text text-transparent">
                Polo T-Shirts
              </span>
              {' '}That Define Your Brand
            </motion.h1>

            <motion.p
              custom={2} variants={fadeUp} initial="hidden" animate="visible"
              className="mt-5 max-w-[520px] text-[17px] leading-8 text-slate-600"
            >
              Premium quality polo shirts with your logo — embroidered or screen-printed.
              Bulk pricing from ₹350, MOQ of just 10 pieces, and pan-India delivery in 5–7 days.
            </motion.p>

            {/* Trust badges */}
            <motion.div
              custom={3} variants={fadeUp} initial="hidden" animate="visible"
              className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2"
            >
              {trustBadges.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-[14px] text-slate-600">
                  <Icon className="h-4 w-4 flex-none text-blue-600" />
                  <span>{text}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              custom={4} variants={fadeUp} initial="hidden" animate="visible"
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link
                href="#polo-catalog"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-7 py-3.5 text-[15px] font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-700 hover:shadow-blue-600/40 active:scale-95"
              >
                Customize Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#polo-catalog"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-[15px] font-semibold text-slate-800 shadow-sm transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 active:scale-95"
              >
                Browse Collection
              </Link>
            </motion.div>

            {/* Stats row */}
            <motion.div
              custom={5} variants={fadeUp} initial="hidden" animate="visible"
              className="mt-10 flex flex-wrap items-center gap-8 border-t border-slate-200/70 pt-8"
            >
              {stats.map(({ value, label }) => (
                <div key={label}>
                  <div className="text-[24px] font-black text-slate-950">{value}</div>
                  <div className="mt-0.5 text-[12px] uppercase tracking-[0.16em] text-slate-500">{label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Right: Visual ─────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] as const, delay: 0.15 }}
            className="relative"
          >
            <div className="relative mx-auto max-w-[520px] lg:max-w-none">
              {/* Main image card */}
              <div className="relative overflow-hidden rounded-[2.5rem] border border-white/80 bg-white shadow-[0_32px_80px_rgba(37,99,235,0.18)]">
                <img
                  src="https://images.pexels.com/photos/2897531/pexels-photo-2897531.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Premium custom polo shirt for corporate branding"
                  className="h-[400px] w-full object-cover lg:h-[460px]"
                  loading="eager"
                />
                {/* Gradient overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/15 via-transparent to-transparent" />
              </div>

              {/* Floating badge — MOQ */}
              <motion.div
                animate={{ y: [0, -9, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-6 top-10 z-10 rounded-2xl border border-blue-100 bg-white px-4 py-3 shadow-xl"
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600">MOQ</p>
                <p className="mt-0.5 text-[24px] font-black text-slate-950">10 pcs</p>
              </motion.div>

              {/* Floating badge — Rating */}
              <motion.div
                animate={{ y: [0, 9, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                className="absolute -right-6 bottom-16 z-10 rounded-2xl border border-amber-100 bg-white px-4 py-3 shadow-xl"
              >
                <div className="flex items-center gap-0.5 text-amber-400">
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
                </div>
                <p className="mt-1 text-[14px] font-bold text-slate-950">4.9 / 5 Rating</p>
                <p className="text-[11px] text-slate-500">5,000+ reviews</p>
              </motion.div>

              {/* Floating badge — Express */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -right-4 top-8 z-10 rounded-2xl border border-emerald-100 bg-white px-4 py-3 shadow-xl"
              >
                <div className="flex items-center gap-1.5">
                  <Zap className="h-4 w-4 text-emerald-600" />
                  <p className="text-[12px] font-bold text-emerald-700">Express</p>
                </div>
                <p className="mt-0.5 text-[14px] font-black text-slate-950">3-day delivery</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
