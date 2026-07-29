'use client';

import { motion } from 'framer-motion';
import {
  Award, Palette, Clock, Ruler, Package, Shield, Truck, Headphones, Globe, Droplets,
  Star, Zap, CheckCircle, HeartHandshake, Medal, Rocket, ThumbsUp, BadgeCheck,
} from 'lucide-react';
import type { FeaturesSection as TFeaturesSection } from '@/types/category-page';

const ICON_MAP: Record<string, React.ElementType> = {
  Award, Palette, Clock, Ruler, Package, Shield, Truck, Headphones, Globe, Droplets,
  Star, Zap, CheckCircle, HeartHandshake, Medal, Rocket, ThumbsUp, BadgeCheck,
};

export default function FeaturesSection({ data }: { data: TFeaturesSection }) {
  return (
    <section className="bg-[#F8FAFC] py-20">
      <div className="mx-auto max-w-[1700px] px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-[32px] font-extrabold tracking-tight text-slate-950 sm:text-[40px]">
            {data.title}
          </h2>
          {data.subtitle && (
            <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-8 text-slate-600">
              {data.subtitle}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {data.items.map((item, i) => {
            const Icon = ICON_MAP[item.icon] ?? CheckCircle;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] as const }}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
              >
                <div
                  className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{ backgroundColor: item.bg }}
                >
                  <Icon className="h-5 w-5" style={{ color: item.accent }} />
                </div>
                <h3 className="text-[16px] font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-7 text-slate-600">{item.body}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
