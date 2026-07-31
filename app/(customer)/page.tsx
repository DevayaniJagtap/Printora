import {
  getExploreCategoryTiles,
  getMostPopularProducts,
  getTrendingProducts,
  getBrowseCatalogProducts,
} from '@/actions/catalog';
import HomePageClient from '../components/HomePageClient';

// Forces this route to render fresh on every request rather than being
// prerendered once at build time — required so the "Explore by category"
// random product selection, "Most Popular" (soldCount) and "Trending"
// (createdAt) sections all reflect the latest catalog data on every load.
export const dynamic = 'force-dynamic';

const EXPLORE_PRODUCT_COUNT = 8;
const CAROUSEL_PRODUCT_COUNT = 6;

export default async function Home() {
  const [exploreProducts, popularProducts, browseProducts] = await Promise.all([
    getExploreCategoryTiles(EXPLORE_PRODUCT_COUNT),
    getMostPopularProducts(CAROUSEL_PRODUCT_COUNT),
    getBrowseCatalogProducts(),
  ]);
  // Fetched after popularProducts so its random fallback can avoid
  // repeating whatever "Most Popular" already picked (see getTrendingProducts).
  const trendingProducts = await getTrendingProducts(
    CAROUSEL_PRODUCT_COUNT,
    popularProducts.map((product) => product.id),
  );

  return (
    <HomePageClient
      exploreProducts={exploreProducts}
      popularProducts={popularProducts}
      trendingProducts={trendingProducts}
      browseProducts={browseProducts}
    />
  );
}
