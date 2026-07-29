/* ─────────────────────────────────────────────────────────────
   Printora – Recommended products
   Samples real entries from the universal product catalog (now
   MongoDB-backed via actions/catalog.ts) so "Recommended for you"
   always links to a real, working /customize/[slug] route. No fake
   data.
   ───────────────────────────────────────────────────────────── */

import { getProductPages } from '@/actions/catalog';

export interface RecommendedProduct {
  id: string;
  slug: string;
  name: string;
  imageUrl: string;
  price: number;
  currency: string;
  category: string;
  route: string;
}

export async function getRecommendedProducts(count = 6): Promise<RecommendedProduct[]> {
  const { categories } = await getProductPages();
  const pool: RecommendedProduct[] = [];

  for (const category of categories) {
    const categoryLabel = category.breadcrumb[category.breadcrumb.length - 1]?.label ?? category.slug;
    const featured = category.products.find((p) => p.badge) ?? category.products[0];
    if (!featured) continue;
    const slug = featured.slug ?? featured.id;
    pool.push({
      id: featured.id,
      slug,
      name: featured.name,
      imageUrl: featured.imageUrl,
      price: featured.price,
      currency: featured.currency,
      category: categoryLabel,
      route: `/customize/${slug}`,
    });
  }

  // Deterministic-but-varied sample (no Math.random — this can run during
  // render on the server, so it must be stable across requests).
  const step = Math.max(1, Math.floor(pool.length / count));
  const sample: RecommendedProduct[] = [];
  for (let i = 0; i < pool.length && sample.length < count; i += step) {
    sample.push(pool[i]);
  }
  return sample;
}
