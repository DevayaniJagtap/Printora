import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getCategoryBySlug } from '@/actions/catalog';
import UniversalCustomizer from '@/components/customize/UniversalCustomizer';
import type { CategoryPageData } from '@/types/category-page';

type Props = { params: Promise<{ slug: string }> };

// The mega-menu links "Award Trophies" to /gifts/trophies (not
// /gifts/award-trophies) — the JSON category slug already matches, so no
// alias is needed here, but the map is kept for any future mismatches.
const SLUG_ALIASES: Record<string, string> = {};

const GIFTS_ALBUMS_SLUGS = [
  'gift-sets', 'branded-merchandise', 'trophies', 'desk-accessories',
  'photo-albums', 'canvas-prints', 'photo-mugs', 'photo-books',
  'festive-packaging', 'greeting-cards', 'event-giveaways',
];

async function resolveCategory(slug: string): Promise<CategoryPageData | undefined> {
  const resolvedSlug = SLUG_ALIASES[slug] ?? slug;
  if (!GIFTS_ALBUMS_SLUGS.includes(resolvedSlug)) return undefined;
  return getCategoryBySlug(resolvedSlug);
}

export async function generateStaticParams() {
  return GIFTS_ALBUMS_SLUGS.map((slug) => ({ slug }));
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

export default async function GiftsSlugPage({ params }: Props) {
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
