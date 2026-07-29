import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import type { CTASectionData } from '@/types/category-page';

export default function CTASection({ data }: { data: CTASectionData }) {
  return (
    <section className="bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] py-20">
      <div className="mx-auto max-w-[1700px] px-4 sm:px-6 lg:px-8">
        {/* How it works */}
        {data.steps && data.steps.length > 0 && (
          <div className="mb-16">
            <h2 className="mb-10 text-center text-[28px] font-extrabold text-white sm:text-[36px]">
              How It Works
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {data.steps.map((step) => (
                <div key={step.id} className="relative rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                  <div className="mb-4 inline-block rounded-xl bg-[#F59E0B] px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.18em] text-slate-950">
                    Step {step.step}
                  </div>
                  <h3 className="text-[16px] font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-[13px] leading-6 text-slate-400">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Final CTA panel */}
        <div className="mx-auto max-w-2xl rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-sm">
          <h2 className="text-[28px] font-extrabold text-white sm:text-[36px]">{data.title}</h2>
          {data.subtitle && (
            <p className="mx-auto mt-4 max-w-xl text-[16px] leading-7 text-slate-400">{data.subtitle}</p>
          )}

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href={data.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-8 py-3.5 text-[15px] font-bold text-slate-950 shadow-lg shadow-amber-500/30 transition hover:bg-amber-400 active:scale-95"
            >
              {data.primaryCta.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
            {data.secondaryCta && (
              <Link
                href={data.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-8 py-3.5 text-[15px] font-semibold text-white transition hover:bg-white/20"
              >
                <Phone className="h-4 w-4" />
                {data.secondaryCta.label}
              </Link>
            )}
            {data.tertiaryCta && (
              <Link
                href={data.tertiaryCta.href}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-8 py-3.5 text-[15px] font-semibold text-white transition hover:bg-white/20"
              >
                {data.tertiaryCta.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
