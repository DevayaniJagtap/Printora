import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getAllCategorySlugs, getCategoryBySlug } from '@/actions/catalog';
import UniversalCategoryPage from '@/components/category/UniversalCategoryPage';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getAllCategorySlugs();
  return slugs.map((slug) => ({ slug }));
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

export default async function CategorySlugPage({ params }: Props) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();
  return <UniversalCategoryPage data={category} />;
}
