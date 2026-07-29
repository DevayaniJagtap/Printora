import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getAllCategorySlugs, getCategoryBySlug } from '@/actions/catalog';
import UniversalCategoryPage from '@/components/category/UniversalCategoryPage';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const labelsPackagingSlugs = [
    'product-labels', 'address-labels', 'qr-code-labels', 'roll-labels',
    'die-cut-stickers', 'circle-stickers', 'square-stickers', 'holographic-stickers',
    'custom-boxes', 'paper-bags', 'mailer-envelopes', 'tissue-paper',
    'hang-tags', 'wax-seals', 'kraft-labels',
  ];
  const allSlugs = await getAllCategorySlugs();
  return allSlugs.filter((slug) => labelsPackagingSlugs.includes(slug)).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: 'Not Found — Printora' };
  return {
    title: category.meta.title,
    description: category.meta.description,
  };
}

export default async function LabelsPackagingSlugPage({ params }: Props) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();
  return <UniversalCategoryPage data={category} />;
}
