import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getCategoryBySlug } from '@/actions/catalog';
import UniversalCustomizer from '@/components/customize/UniversalCustomizer';
import type { CategoryPageData } from '@/types/category-page';

type Props = { params: Promise<{ slug: string }> };

const PENS_SLUGS = [
  'ballpoint', 'metal-ballpoint', 'twist-ballpoint',
  'gel', 'rollerball', 'fountain',
  'budget-promo', 'executive', 'stylus', 'eco-friendly',
];

async function resolveCategory(slug: string): Promise<CategoryPageData | undefined> {
  if (!PENS_SLUGS.includes(slug)) return undefined;
  return getCategoryBySlug(slug);
}

export async function generateStaticParams() {
  return PENS_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = await resolveCategory(slug);
  if (!category) return { title: 'Not Found — Printora' };
  return {
    title: category.meta.title,
    description: category.meta.description,
  };
}

export default async function PensSlugPage({ params }: Props) {
  const { slug } = await params;
  const category = await resolveCategory(slug);
  if (!category) notFound();

  const featuredProduct = category.products[0];
  const categoryLabel = category.breadcrumb[category.breadcrumb.length - 1]?.label ?? category.slug;

  return (
    <UniversalCustomizer
      product={featuredProduct}
      categorySlug={category.slug}
      categoryLabel={categoryLabel}
    />
  );
}
