import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getCategoryBySlug } from '@/actions/catalog';
import UniversalCustomizer from '@/components/customize/UniversalCustomizer';
import type { CategoryPageData } from '@/types/category-page';

type Props = { params: Promise<{ slug: string }> };

// The mega-menu already uses a couple of shorthand slugs that don't exactly
// match the underlying JSON category slug (e.g. "jerseys" for the
// "sports-jerseys" category). Resolve those here rather than renaming the
// working nav link or the JSON category.
const SLUG_ALIASES: Record<string, string> = {
  jerseys: 'sports-jerseys',
};

const CLOTHING_BAGS_SLUGS = [
  'backpacks', 'laptop-bags', 'travel-bags', 'duffle-bags', 'embroidered-laptop-bags',
  'corporate-uniforms', 'sports-jerseys', 'aprons', 'custom-caps',
];

async function resolveCategory(slug: string): Promise<CategoryPageData | undefined> {
  const resolvedSlug = SLUG_ALIASES[slug] ?? slug;
  if (!CLOTHING_BAGS_SLUGS.includes(resolvedSlug)) return undefined;
  return getCategoryBySlug(resolvedSlug);
}

export async function generateStaticParams() {
  return Object.keys(SLUG_ALIASES).length
    ? [...CLOTHING_BAGS_SLUGS, ...Object.keys(SLUG_ALIASES)].map((slug) => ({ slug }))
    : CLOTHING_BAGS_SLUGS.map((slug) => ({ slug }));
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

export default async function ClothingBagsSlugPage({ params }: Props) {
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
