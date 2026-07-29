import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

import { productRegistry } from '@/app/data/templateMapping';
import PrintingTemplate    from '@/app/components/templates/PrintingTemplate';
import ApparelTemplate     from '@/app/components/templates/ApparelTemplate';
import AccessoriesTemplate from '@/app/components/templates/AccessoriesTemplate';
import PromoTemplate       from '@/app/components/templates/PromoTemplate';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = productRegistry[slug];
  if (!entry) return {};
  return {
    title:       entry.data.meta.title,
    description: entry.data.meta.description,
  };
}

export function generateStaticParams() {
  return Object.keys(productRegistry).map((slug) => ({ slug }));
}

export default async function ProductSlugPage({ params }: Props) {
  const { slug } = await params;
  const entry = productRegistry[slug];
  if (!entry) notFound();

  switch (entry.template) {
    case 'printing':
      return <PrintingTemplate data={entry.data} />;
    case 'apparel':
      return <ApparelTemplate data={entry.data} />;
    case 'accessories':
      return <AccessoriesTemplate data={entry.data} />;
    case 'promo':
      return <PromoTemplate data={entry.data} />;
  }
}
