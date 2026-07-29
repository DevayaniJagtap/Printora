'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import type { PoloReview } from '@/types/polo';

interface Props {
  reviews: PoloReview[];
}

export default function Testimonials({ reviews }: Props) {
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
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-blue-600">Customer Reviews</p>
          <h2 className="mt-2 text-[34px] font-extrabold tracking-[-0.02em] text-slate-950 sm:text-[40px]">
            Trusted by 500+ Businesses
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[16px] text-slate-500">
            Real feedback from real customers who chose Printora for their corporate polo orders.
          </p>

          {/* Summary stats */}
          <div className="mx-auto mt-6 flex flex-wrap justify-center gap-6">
            {[
              { value: '4.9 / 5', label: 'Average Rating' },
              { value: '5,000+', label: 'Verified Reviews' },
              { value: '98%', label: 'Would Recommend' },
            ].map(({ value, label }) => (
              <div key={label} className="rounded-2xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
                <p className="text-[24px] font-black text-slate-950">{value}</p>
                <p className="mt-0.5 text-[12px] uppercase tracking-[0.14em] text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {reviews.map((review, i) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }}
              className="relative flex flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
            >
              <Quote className="absolute right-5 top-5 h-8 w-8 text-blue-100" />

              {/* Rating */}
              <div className="flex gap-0.5 text-amber-400">
                {Array.from({ length: 5 }, (_, idx) => (
                  <Star
                    key={idx}
                    className={`h-4 w-4 ${idx < review.rating ? 'fill-current' : 'fill-none stroke-current opacity-30'}`}
                  />
                ))}
              </div>

              <p className="mt-4 flex-1 text-[14px] leading-7 text-slate-700">"{review.review}"</p>

              <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                <img
                  src={review.imageUrl}
                  alt={review.name}
                  className="h-10 w-10 rounded-full object-cover"
                  loading="lazy"
                />
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-bold text-slate-900">{review.name}</p>
                  <p className="truncate text-[12px] text-slate-500">{review.role} · {review.company}</p>
                </div>
                <div className="ml-auto shrink-0 text-right">
                  <p className="text-[11px] font-bold text-blue-600">{review.orderQty} pcs</p>
                  <p className="text-[10px] text-slate-400">{review.date}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
