import type { Metadata } from 'next';
import { getBrowseCatalogProducts } from '@/actions/catalog';
import BrowsePageClient from './BrowsePageClient';

type Props = { searchParams: Promise<{ category?: string; q?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { category } = await searchParams;
  return { title: category ? `${category} — Printora` : 'Browse Products — Printora' };
}

export default async function BrowsePage({ searchParams }: Props) {
  const { category, q } = await searchParams;
  const browseProducts = await getBrowseCatalogProducts();

  return <BrowsePageClient browseProducts={browseProducts} initialCategory={category} initialSearchTerm={q} />;
}
