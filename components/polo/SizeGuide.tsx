'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Ruler } from 'lucide-react';

const MENS = [
  { size: 'XS',  chest: '34–36"', shoulder: '16.5"', length: '27"', sleeve: '8.5"' },
  { size: 'S',   chest: '36–38"', shoulder: '17.5"', length: '28"', sleeve: '9"'   },
  { size: 'M',   chest: '38–40"', shoulder: '18.5"', length: '29"', sleeve: '9.5"' },
  { size: 'L',   chest: '40–42"', shoulder: '19.5"', length: '30"', sleeve: '10"'  },
  { size: 'XL',  chest: '42–44"', shoulder: '20.5"', length: '31"', sleeve: '10.5"'},
  { size: '2XL', chest: '44–46"', shoulder: '21.5"', length: '32"', sleeve: '11"'  },
  { size: '3XL', chest: '46–48"', shoulder: '22.5"', length: '33"', sleeve: '11.5"'},
];

const WOMENS = [
  { size: 'XS',  chest: '32–34"', shoulder: '14.5"', length: '25"', sleeve: '7.5"' },
  { size: 'S',   chest: '34–36"', shoulder: '15.5"', length: '26"', sleeve: '8"'   },
  { size: 'M',   chest: '36–38"', shoulder: '16.5"', length: '27"', sleeve: '8.5"' },
  { size: 'L',   chest: '38–40"', shoulder: '17.5"', length: '28"', sleeve: '9"'   },
  { size: 'XL',  chest: '40–42"', shoulder: '18.5"', length: '29"', sleeve: '9.5"' },
  { size: '2XL', chest: '42–44"', shoulder: '19.5"', length: '30"', sleeve: '10"'  },
];

const TIPS = [
  'Measure across your chest at the fullest point, arms relaxed.',
  'Shoulder measurement is taken from the seam at one shoulder tip to the other.',
  'Garment length is from the highest point of the shoulder to the bottom hem.',
  'If between sizes, order the larger — our polos are preshrunk and will not shrink further after washing.',
];

export default function SizeGuide() {
  const [tab, setTab] = useState<'mens' | 'womens'>('mens');
  const rows = tab === 'mens' ? MENS : WOMENS;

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
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-blue-600">Size Guide</p>
          <h2 className="mt-2 text-[34px] font-extrabold tracking-[-0.02em] text-slate-950 sm:text-[40px]">
            Find Your Perfect Fit
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[16px] text-slate-500">
            All measurements are in inches and represent the garment dimensions — not body measurements.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="mb-6 flex justify-center gap-3">
          {(['mens', 'womens'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-xl px-6 py-2.5 text-[14px] font-semibold transition ${
                tab === t
                  ? 'bg-[#2563EB] text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700'
              }`}
            >
              {t === 'mens' ? "Men's" : "Women's"}
            </button>
          ))}
        </div>

        {/* Table */}
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm"
        >
          <table className="w-full min-w-[480px] border-collapse text-[14px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                {['Size', 'Chest', 'Shoulder', 'Length', 'Sleeve'].map((h) => (
                  <th key={h} className="px-5 py-3.5 text-left text-[12px] font-bold uppercase tracking-[0.14em] text-slate-500">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={row.size}
                  className={`border-b border-slate-100 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}
                >
                  <td className="px-5 py-3.5 font-bold text-slate-950">{row.size}</td>
                  <td className="px-5 py-3.5 text-slate-700">{row.chest}</td>
                  <td className="px-5 py-3.5 text-slate-700">{row.shoulder}</td>
                  <td className="px-5 py-3.5 text-slate-700">{row.length}</td>
                  <td className="px-5 py-3.5 text-slate-700">{row.sleeve}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Tips */}
        <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-6">
          <div className="flex items-center gap-2 text-[13px] font-bold text-blue-800">
            <Ruler className="h-4 w-4" />
            Measurement Tips
          </div>
          <ul className="mt-3 space-y-2">
            {TIPS.map((tip) => (
              <li key={tip} className="flex items-start gap-2 text-[13px] text-blue-700">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
