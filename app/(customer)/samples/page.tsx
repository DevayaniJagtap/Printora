import Link from 'next/link';
import { ArrowLeft, Package, Check } from 'lucide-react';

export default function SamplesPage() {
  const sampleKits = [
    {
      name: 'Startup Essentials',
      description: 'Perfect for new businesses looking to establish brand identity',
      items: [
        'Business Cards (500)',
        'Letterheads (250)',
        'Envelopes (250)',
        'Branded Stickers',
      ],
      price: '₹2,499',
    },
    {
      name: 'Marketing Bundle',
      description: 'Comprehensive set for marketing campaigns and promotions',
      items: [
        'Brochures (100)',
        'Flyers (500)',
        'Banners (2)',
        'Social Media Templates',
      ],
      price: '₹4,999',
    },
    {
      name: 'Apparel Pack',
      description: 'Complete team uniform and branded clothing solution',
      items: [
        'Custom Polo T-Shirts (5)',
        'Custom T-Shirts (5)',
        'Caps (3)',
        'Embroidered Patches',
      ],
      price: '₹3,999',
    },
    {
      name: 'Premium Corporate',
      description: 'Executive-level branding materials and merchandise',
      items: [
        'Premium Business Cards (1000)',
        'Executive Letterheads (500)',
        'Desk Accessories',
        'Corporate Gifts',
      ],
      price: '₹7,999',
    },
  ];

  return (
    <div className="min-h-screen w-full bg-transparent pb-20 font-sans text-slate-900 antialiased">
      <section className="w-full px-0 pt-8">
        <div className="mx-auto max-w-[1700px]">
          <Link href="/" className="inline-flex items-center gap-2 text-sky-600 hover:text-sky-700 mb-8 transition">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <div className="mb-10">
            <h1 className="text-[48px] font-bold tracking-tight text-slate-900 mb-4">
              Build Your Sample Kit
            </h1>
            <p className="text-[18px] text-slate-600 max-w-2xl">
              Explore our curated sample kits designed for businesses of all sizes. Test quality and design before placing bulk orders.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full px-0 pt-6">
        <div className="mx-auto max-w-[1700px]">
          <div className="grid gap-6 md:grid-cols-2">
            {sampleKits.map((kit) => (
              <div
                key={kit.name}
                className="rounded-[28px] border border-white/80 bg-[linear-gradient(145deg,#ffffff,#eef8ff)] p-7 shadow-[0_16px_45px_rgba(120,164,204,0.12)] hover:shadow-[0_22px_55px_rgba(95,146,190,0.18)] transition"
              >
                <div className="mb-4">
                  <h2 className="text-[24px] font-bold text-slate-900 mb-2">{kit.name}</h2>
                  <p className="text-[14px] text-slate-600">{kit.description}</p>
                </div>

                <div className="mb-6">
                  <h3 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-sky-700 mb-3">
                    What's Included
                  </h3>
                  <ul className="space-y-2">
                    {kit.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-[14px] text-slate-700">
                        <Check className="h-4 w-4 text-sky-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[12px] text-slate-500 uppercase tracking-[0.12em]">Starting at</p>
                    <p className="text-[28px] font-bold text-slate-900">{kit.price}</p>
                  </div>
                  <button className="rounded-full bg-sky-600 px-6 py-3 text-[14px] font-semibold text-white transition hover:bg-sky-700">
                    Order Kit
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full px-0 pt-20">
        <div className="mx-auto max-w-[1700px] rounded-[32px] bg-gradient-to-br from-white via-[#f3f9ff] to-[#eef6ff] p-8 shadow-[0_18px_55px_rgba(112,161,201,0.12)] border border-white/80">
          <div className="text-center">
            <h2 className="text-[32px] font-bold text-slate-900 mb-4">
              Can't find what you're looking for?
            </h2>
            <p className="text-[16px] text-slate-600 mb-6 max-w-2xl mx-auto">
              Create a custom sample kit tailored to your specific needs. Our design team will help you select the perfect products.
            </p>
            <button className="rounded-full bg-sky-600 px-8 py-3 text-[14px] font-semibold text-white transition hover:bg-sky-700">
              Customize Your Kit
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
