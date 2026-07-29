import type { DescriptionSection } from '@/types/category-page';

export default function CategoryDescription({ data }: { data: DescriptionSection }) {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-[1700px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-[28px] font-bold tracking-tight text-slate-900 sm:text-[34px]">
            {data.title}
          </h2>
          <div className="mt-6 space-y-5">
            {data.paragraphs.map((para, i) => (
              <p key={i} className="text-[16px] leading-8 text-slate-600">
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
