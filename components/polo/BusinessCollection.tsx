'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const COLLECTIONS = [
  {
    title: 'Corporate & Office',
    subtitle: 'Professional polo shirts for teams, client meetings, and daily wear.',
    image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600',
    badge: 'From ₹450',
    accent: '#2563EB',
    bg: '#EFF6FF',
    href: '#polo-catalog',
  },
  {
    title: 'Sports & Fitness',
    subtitle: 'Moisture-wicking, breathable polo shirts built for performance.',
    image: 'https://images.pexels.com/photos/3823207/pexels-photo-3823207.jpeg?auto=compress&cs=tinysrgb&w=600',
    badge: 'From ₹390',
    accent: '#059669',
    bg: '#ECFDF5',
    href: '#polo-catalog',
  },
  {
    title: 'Hospitality & Hotels',
    subtitle: 'Elegant, guest-facing uniforms that represent your brand values.',
    image: 'https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=600',
    badge: 'From ₹520',
    accent: '#7C3AED',
    bg: '#F5F3FF',
    href: '#polo-catalog',
  },
  {
    title: 'Schools & Events',
    subtitle: 'Comfortable, durable polo shirts for students and event staff.',
    image: 'https://images.pexels.com/photos/8197534/pexels-photo-8197534.jpeg?auto=compress&cs=tinysrgb&w=600',
    badge: 'From ₹350',
    accent: '#D97706',
    bg: '#FFFBEB',
    href: '#polo-catalog',
  },
];

export default function BusinessCollection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-[1700px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-blue-600">Collections by Industry</p>
          <h2 className="mt-2 text-[34px] font-extrabold tracking-[-0.02em] text-slate-950 sm:text-[40px]">
            Built for Every Business
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[16px] text-slate-500">
            From corporate boardrooms to gym floors — we have the right polo for your industry.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {COLLECTIONS.map((col, i) => (
            <motion.a
              key={col.title}
              href={col.href}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }}
              className="group relative overflow-hidden rounded-2xl shadow-sm ring-1 ring-slate-200/60 transition hover:shadow-lg"
              style={{ background: col.bg }}
            >
              <div className="overflow-hidden">
                <img
                  src={col.image}
                  alt={col.title}
                  className="h-[200px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <span
                  className="inline-block rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em]"
                  style={{ background: `${col.accent}18`, color: col.accent }}
                >
                  {col.badge}
                </span>
                <h3 className="mt-2.5 text-[18px] font-extrabold text-slate-950">{col.title}</h3>
                <p className="mt-1 text-[13px] leading-6 text-slate-600">{col.subtitle}</p>
                <div
                  className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold transition group-hover:gap-3"
                  style={{ color: col.accent }}
                >
                  Shop Now <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
