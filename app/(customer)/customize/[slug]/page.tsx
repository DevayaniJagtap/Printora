import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { findProductBySlug } from '@/actions/catalog';
import UniversalCustomizer from '@/components/customize/UniversalCustomizer';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const found = await findProductBySlug(slug);
  if (!found) return { title: 'Not Found — Printora' };
  return {
    title: `Customize ${found.product.name} | Printora`,
    description: `Personalise ${found.product.name} with your own text, logo, and colours.`,
  };
}

export default async function CustomizeSlugPage({ params }: Props) {
  const { slug } = await params;
  const found = await findProductBySlug(slug);
  if (!found) notFound();

  return (
    <UniversalCustomizer
      product={found.product}
      categorySlug={found.categorySlug}
      categoryLabel={found.categoryLabel}
    />
  );
}
