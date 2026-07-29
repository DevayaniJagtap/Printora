'use client';

import Link from 'next/link';
import { motion, LazyMotion, domAnimation } from 'framer-motion';
import {
  CreditCard, FileText, Mail, Megaphone, BookOpen, Stamp,
  Package, Tag, Shirt, Award, HardHat, Coffee, Pen, Droplets, Umbrella,
} from 'lucide-react';

const categories = [
  { name: 'Visiting Cards',  href: '/category/visiting-cards',    icon: CreditCard,  color: 'bg-sky-50 text-sky-600'     },
  { name: 'Letterheads',     href: '/category/stationery',        icon: FileText,    color: 'bg-indigo-50 text-indigo-600'},
  { name: 'Envelopes',       href: '/category/stationery',        icon: Mail,        color: 'bg-violet-50 text-violet-600'},
  { name: 'Flyers',          href: '/category/signs-marketing',   icon: Megaphone,   color: 'bg-orange-50 text-orange-600'},
  { name: 'Brochures',       href: '/category/signs-marketing',   icon: BookOpen,    color: 'bg-amber-50 text-amber-600' },
  { name: 'Stamps',          href: '/category/stamps',            icon: Stamp,       color: 'bg-rose-50 text-rose-600'   },
  { name: 'Packaging',       href: '/category/labels-packaging',  icon: Package,     color: 'bg-emerald-50 text-emerald-600'},
  { name: 'Labels',          href: '/category/labels-packaging',  icon: Tag,         color: 'bg-teal-50 text-teal-600'   },
  { name: 'T-Shirts',        href: '/category/clothing-bags',     icon: Shirt,       color: 'bg-blue-50 text-blue-600'   },
  { name: 'Polo Shirts',     href: '/products/custom-polo-tshirt',icon: Award,       color: 'bg-cyan-50 text-cyan-600'   },
  { name: 'Caps',            href: '/clothing-bags/custom-caps',  icon: HardHat,     color: 'bg-lime-50 text-lime-600'   },
  { name: 'Mugs',            href: '/category/drinkware',         icon: Coffee,      color: 'bg-yellow-50 text-yellow-600'},
  { name: 'Pens',            href: '/category/pens',              icon: Pen,         color: 'bg-pink-50 text-pink-600'   },
  { name: 'Drinkware',       href: '/category/drinkware',         icon: Droplets,    color: 'bg-sky-50 text-sky-500'     },
  { name: 'Umbrellas',       href: '/category/umbrellas-rainwear',icon: Umbrella,    color: 'bg-slate-50 text-slate-600' },
];

export default function ExploreCategoriesSection() {
  return (
    <section className="w-full py-14">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#009FE3]">
            All Products
          </p>
          <h2 className="mt-1 text-[28px] font-bold tracking-tight text-[#111827]">
            Explore Categories
          </h2>
        </div>
        <Link
          href="/dashboard"
          className="hidden rounded-full border border-[#E5E7EB] bg-white px-5 py-2 text-[13px] font-semibold
                     text-[#111827] shadow-sm transition hover:border-[#009FE3] hover:text-[#009FE3] sm:inline-block"
        >
          View All
        </Link>
      </div>

      <LazyMotion features={domAnimation}>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.name}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03, duration: 0.25 }}
                whileHover={{ scale: 1.02 }}
              >
                <Link
                  href={cat.href}
                  className="flex flex-col items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white
                             px-2 py-5 text-center shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${cat.color}`}>
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                  <span className="text-[12px] font-semibold leading-tight text-[#111827]">
                    {cat.name}
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </LazyMotion>
    </section>
  );
}
