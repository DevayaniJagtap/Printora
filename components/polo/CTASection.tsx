'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';

const STEPS = [
  { step: '01', title: 'Choose Your Style', body: 'Browse our collection and pick the polo, fabric, and colour that fits your brand.' },
  { step: '02', title: 'Upload Your Artwork', body: 'Share your logo in any format — we digitise and optimise it for the print method you choose.' },
  { step: '03', title: 'Approve & Confirm', body: 'Review a digital proof (and a physical sample for large orders). Approve when satisfied.' },
  { step: '04', title: 'We Deliver Pan-India', body: 'Production starts immediately. Live tracking on every shipment to your doorstep.' },
];

export default function CTASection() {
  return (
    <section className="bg-gradient-to-br from-[#0F172A] via-[#1E3A5F] to-[#2563EB] py-20 text-white">
      <div className="mx-auto max-w-[1700px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-blue-300">How It Works</p>
          <h2 className="mt-2 text-[34px] font-extrabold tracking-[-0.02em] text-white sm:text-[40px]">
            From Blank Polo to Branded Team
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[16px] text-blue-200">
            Four simple steps, 5–7 business days, delivered pan-India.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="mb-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }}
              className="relative rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm"
            >
              <span className="text-[40px] font-black text-white/10">{step.step}</span>
              <h3 className="mt-1 text-[16px] font-bold text-white">{step.title}</h3>
              <p className="mt-2 text-[13px] leading-6 text-blue-200">{step.body}</p>
              {i < STEPS.length - 1 && (
                <ArrowRight className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-blue-400 lg:block" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-6 rounded-3xl border border-white/10 bg-white/[0.04] px-8 py-12 text-center backdrop-blur-sm"
        >
          <h3 className="text-[32px] font-extrabold tracking-[-0.02em] text-white sm:text-[38px]">
            Ready to Dress Your Team?
          </h3>
          <p className="max-w-lg text-[16px] text-blue-200">
            Get a free quote in 60 minutes. MOQ of just 10 pieces. Pan-India delivery. 100% quality guarantee.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="#polo-catalog"
              className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-7 py-3.5 text-[15px] font-bold text-slate-950 shadow-lg shadow-amber-500/30 transition hover:bg-amber-400 active:scale-95"
            >
              Start Customising
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="tel:+918888888888"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-7 py-3.5 text-[15px] font-semibold text-white transition hover:bg-white/20 active:scale-95"
            >
              <Phone className="h-4 w-4" />
              Call Us
            </a>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-7 py-3.5 text-[15px] font-semibold text-white transition hover:bg-white/20 active:scale-95"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </button>
          </div>
          <p className="text-[12px] text-blue-300">
            No commitment required · Free design support · Quote in 60 minutes
          </p>
        </motion.div>
      </div>
    </section>
  );
}
