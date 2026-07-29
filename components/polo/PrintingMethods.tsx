'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const METHODS = [
  {
    id: 'embroidery',
    label: 'Embroidery',
    tagline: 'Thread-stitched, raised, and built to last',
    description:
      'Embroidery is the gold standard for polo shirts. Your logo is stitched directly onto the fabric with thousands of coloured threads, creating a premium raised finish that never fades. Best for chest logos, sleeve badges, and collar branding. Every design is digitised by our in-house team before stitching begins.',
    bestFor: ['Corporate logos', 'Hotel uniforms', 'School badges', 'Premium gift orders'],
    specs: ['Up to 10 colours per design', 'Optimal size: 5–12 cm', 'Rated for 100+ wash cycles'],
    image: 'https://images.pexels.com/photos/6195961/pexels-photo-6195961.jpeg?auto=compress&cs=tinysrgb&w=600',
    accent: '#2563EB',
    bg: '#EFF6FF',
  },
  {
    id: 'screen',
    label: 'Screen Printing',
    tagline: 'Vibrant colours for large, bold artwork',
    description:
      'Screen printing pushes ink through a mesh stencil directly onto the fabric, producing bright, vivid colours with excellent coverage. Ideal for larger chest prints, full-back designs, and team kit with big graphics. The inks bond permanently to the fibres with no cracking or peeling after 60+ washes.',
    bestFor: ['Sports kits', 'Events & promotions', 'School T-shirts', 'Gym uniforms'],
    specs: ['Up to 8 spot colours', 'Optimal size: 15–30 cm', 'Flat, smooth finish'],
    image: 'https://images.pexels.com/photos/3720186/pexels-photo-3720186.jpeg?auto=compress&cs=tinysrgb&w=600',
    accent: '#059669',
    bg: '#ECFDF5',
  },
  {
    id: 'dtf',
    label: 'DTF Printing',
    tagline: 'Full-colour photo-quality on any fabric',
    description:
      'Direct-to-Film (DTF) printing transfers a full-colour design from a special film sheet onto the garment using heat. It supports unlimited colours, photographic detail, and complex gradients that are impossible with screen printing. No minimum colour surcharge and works beautifully on polyester and blended fabrics.',
    bestFor: ['Colourful mascot designs', 'Gradient logos', 'Photography prints', 'Small batches'],
    specs: ['Unlimited colours', 'Any design complexity', 'Works on all fabrics'],
    image: 'https://images.pexels.com/photos/4753928/pexels-photo-4753928.jpeg?auto=compress&cs=tinysrgb&w=600',
    accent: '#7C3AED',
    bg: '#F5F3FF',
  },
  {
    id: 'heat',
    label: 'Heat Transfer',
    tagline: 'Versatile, sharp, and great for small runs',
    description:
      'Heat transfer applies a pre-cut vinyl or printed design to the fabric using heat and pressure. It is ideal for names, numbers, and individual personalisation within a bulk order. Each piece can be unique with zero extra setup cost. Perfect for teams where each jersey needs a different name and number.',
    bestFor: ['Individual names & numbers', 'Sports jerseys', 'Personalised gifts', 'Quick-turn samples'],
    specs: ['Full personalisation per piece', 'Crisp edges on any colour', 'Fast turnaround, low MOQ'],
    image: 'https://images.pexels.com/photos/5632397/pexels-photo-5632397.jpeg?auto=compress&cs=tinysrgb&w=600',
    accent: '#D97706',
    bg: '#FFFBEB',
  },
];

export default function PrintingMethods() {
  const [active, setActive] = useState(METHODS[0].id);
  const method = METHODS.find((m) => m.id === active)!;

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
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-blue-600">Branding Methods</p>
          <h2 className="mt-2 text-[34px] font-extrabold tracking-[-0.02em] text-slate-950 sm:text-[40px]">
            Your Logo, Perfected
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[16px] text-slate-500">
            Four industry-leading techniques — each optimised for different artwork styles, quantities, and fabric types.
          </p>
        </motion.div>

        {/* Tab strip */}
        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {METHODS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setActive(m.id)}
              className={`relative rounded-xl px-5 py-2.5 text-[14px] font-semibold transition ${
                active === m.id
                  ? 'text-white shadow-md'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700'
              }`}
              style={active === m.id ? { background: m.accent } : {}}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Detail panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="grid grid-cols-1 items-center gap-10 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm lg:grid-cols-2"
          >
            {/* Image */}
            <div className="overflow-hidden lg:rounded-l-3xl">
              <img
                src={method.image}
                alt={method.label}
                className="h-[340px] w-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Text */}
            <div className="px-8 py-10 lg:pl-10 lg:pr-12">
              <span
                className="inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em]"
                style={{ background: method.bg, color: method.accent }}
              >
                {method.label}
              </span>
              <h3 className="mt-3 text-[26px] font-extrabold text-slate-950">{method.tagline}</h3>
              <p className="mt-3 text-[14px] leading-7 text-slate-600">{method.description}</p>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">Best For</p>
                  <ul className="space-y-1.5">
                    {method.bestFor.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-[13px] text-slate-700">
                        <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: method.accent }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">Specs</p>
                  <ul className="space-y-1.5">
                    {method.specs.map((spec) => (
                      <li key={spec} className="flex items-center gap-2 text-[13px] text-slate-700">
                        <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: method.accent }} />
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                type="button"
                className="mt-8 rounded-xl px-6 py-3 text-[14px] font-semibold text-white shadow-sm transition hover:opacity-90"
                style={{ background: method.accent }}
              >
                Get a Quote with {method.label}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
