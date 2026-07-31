'use server';

/* ─────────────────────────────────────────────────────────────
   Printora – Catalog Server Actions
   Replaces the old `import productPages from '@/data/product-pages.json'`
   pattern. Every function here returns data in exactly the same shape
   (CategoryPageData / CategoryProduct, per types/category-page.ts) that
   every existing consumer already expects — only the data source moved
   from a static JSON import to MongoDB.
   ───────────────────────────────────────────────────────────── */

import { dbConnect } from '@/lib/mongodb';
import { Category } from '@/models/Category';
import { shuffleArray } from '@/lib/shuffle';
import { CATEGORY_SLUG_TO_HEADER_GROUP } from '@/lib/headerCategoryGroups';
import type { CategoryPageData, CategoryProduct, ProductAttributes, ProductColor } from '@/types/category-page';
import type { CarouselProduct } from '@/app/components/ProductCard';

function toPlain<T>(doc: unknown): T {
  const plain = JSON.parse(JSON.stringify(doc));
  if (plain && typeof plain === 'object') {
    delete (plain as Record<string, unknown>)._id;
    delete (plain as Record<string, unknown>).__v;
  }
  return plain as T;
}

/**
 * Customer-facing reads only ever see products where active === true.
 * Every product in the catalog has this field explicitly set (backfilled
 * via scripts/backfill-product-active.mjs) — new products default to
 * `active: true` in models/Category.ts, and the admin panel always writes
 * an explicit boolean, so strict equality is safe here.
 */
function onlyActiveProducts(category: CategoryPageData): CategoryPageData {
  return { ...category, products: category.products.filter((p) => p.active === true) };
}

/** Full catalog, same root shape as the old product-pages.json import: { categories: [...] }. */
export async function getProductPages(): Promise<{ categories: CategoryPageData[] }> {
  await dbConnect();
  const docs = await Category.find({}).lean();
  const categories = toPlain<CategoryPageData[]>(docs).map(onlyActiveProducts);
  return { categories };
}

/** A single category by slug — used by /category/[slug] and the family routes instead of scanning the full catalog. */
export async function getCategoryBySlug(slug: string): Promise<CategoryPageData | undefined> {
  await dbConnect();
  const doc = await Category.findOne({ slug }).lean();
  if (!doc) return undefined;
  return onlyActiveProducts(toPlain<CategoryPageData>(doc));
}

/** Every category slug — used by generateStaticParams(), which only needs the slug field. */
export async function getAllCategorySlugs(): Promise<string[]> {
  await dbConnect();
  const docs = await Category.find({}).select('slug').lean();
  return docs.map((d) => d.slug);
}

export interface FlatCatalogProduct {
  id: string;
  slug: string;
  name: string;
  imageUrl: string;
  price: number;
  currency: string;
  category: string;
  route: string;
}

/** Every product across every category, flattened into a single list with a ready-to-use route — for sections (like homepage "Explore") that pick randomly from the whole catalog rather than one category at a time. */
export async function getAllProducts(): Promise<FlatCatalogProduct[]> {
  await dbConnect();
  const docs = await Category.find({}).lean();
  const categories = toPlain<CategoryPageData[]>(docs);

  const products: FlatCatalogProduct[] = [];
  for (const category of categories) {
    const categoryLabel = category.breadcrumb[category.breadcrumb.length - 1]?.label ?? category.slug;
    for (const product of category.products) {
      if (product.active !== true) continue;
      const slug = product.slug ?? product.id;
      products.push({
        id: slug,
        slug,
        name: product.name,
        imageUrl: product.imageUrl,
        price: product.price,
        currency: product.currency,
        category: categoryLabel,
        route: `/customize/${slug}`,
      });
    }
  }
  return products;
}

export interface BrowseCatalogProduct {
  id: string;
  slug: string;
  name: string;
  description?: string;
  imageUrl: string;
  price: number;
  currency: string;
  badge?: string | null;
  /** The product's real, immediate category label (e.g. "Custom Caps") — shown as a badge, not used for the top-level filter chips. */
  categoryLabel: string;
  /** Which header-nav category this product's chip/filter belongs to (e.g. "Clothing, Caps & Bags"). */
  headerCategory: string;
  colors?: ProductColor[];
  rating: number;
  /** Raw per-product attributes (size, material, brand, ...) — filter option lists are derived from these, not hardcoded. */
  attributes: ProductAttributes;
  route: string;
}

/**
 * Every active product whose category is reachable from the header mega-nav,
 * flattened for the homepage's "Browse & Filter Products" section. Products
 * in categories not linked from any header menu (a handful of legacy/orphaned
 * categories) are excluded entirely, so every card and every filter chip
 * here corresponds to a real header category.
 */
export async function getBrowseCatalogProducts(): Promise<BrowseCatalogProduct[]> {
  await dbConnect();
  const docs = await Category.find({}).lean();
  const categories = toPlain<CategoryPageData[]>(docs);

  const seenSlugs = new Set<string>();
  const products: BrowseCatalogProduct[] = [];

  for (const category of categories) {
    const headerCategory = CATEGORY_SLUG_TO_HEADER_GROUP[category.slug];
    if (!headerCategory) continue; // not reachable from any header nav item

    const categoryLabel = category.breadcrumb[category.breadcrumb.length - 1]?.label ?? category.slug;

    for (const product of category.products) {
      if (product.active !== true) continue;
      const slug = product.slug ?? product.id;
      if (seenSlugs.has(slug)) continue; // defensive — slugs are already globally unique in practice
      seenSlugs.add(slug);

      products.push({
        id: slug,
        slug,
        name: product.name,
        description: product.description,
        imageUrl: product.imageUrl,
        price: product.price,
        currency: product.currency,
        badge: product.badge,
        categoryLabel,
        headerCategory,
        colors: product.colors,
        rating: product.rating,
        attributes: product.attributes ?? {},
        route: `/customize/${slug}`,
      });
    }
  }

  return products;
}

/**
 * Picks `count` random, distinct categories (each with at least one active
 * product) for the homepage "Explore by category" section. Unlike
 * getAllProducts(), the tile's `name`/`category` is always the category's
 * own label — the same label its /category/[slug] page and nav use — so
 * only the pictured product (and its image) varies between refreshes; the
 * title never does.
 */
export async function getExploreCategoryTiles(count: number): Promise<FlatCatalogProduct[]> {
  await dbConnect();
  const docs = await Category.find({}).lean();
  const categories = toPlain<CategoryPageData[]>(docs);

  const eligible = categories
    .map((category) => ({ category, activeProducts: category.products.filter((p) => p.active === true) }))
    .filter((entry) => entry.activeProducts.length > 0);

  const chosen = shuffleArray(eligible).slice(0, count);

  return chosen.map(({ category, activeProducts }) => {
    const categoryLabel = category.breadcrumb[category.breadcrumb.length - 1]?.label ?? category.slug;
    const product = activeProducts[Math.floor(Math.random() * activeProducts.length)];
    const slug = product.slug ?? product.id;
    return {
      id: slug,
      slug,
      name: categoryLabel,
      imageUrl: product.imageUrl,
      price: product.price,
      currency: product.currency,
      category: categoryLabel,
      route: `/category/${category.slug}`,
    };
  });
}

/** Every active product across every category, paired with its category's own label — shared by getMostPopularProducts/getTrendingProducts. */
async function flattenActiveProducts(): Promise<Array<{ product: CategoryProduct; categoryLabel: string }>> {
  await dbConnect();
  const docs = await Category.find({}).lean();
  const categories = toPlain<CategoryPageData[]>(docs);

  const flattened: Array<{ product: CategoryProduct; categoryLabel: string }> = [];
  for (const category of categories) {
    const categoryLabel = category.breadcrumb[category.breadcrumb.length - 1]?.label ?? category.slug;
    for (const product of category.products) {
      if (product.active !== true) continue;
      flattened.push({ product, categoryLabel });
    }
  }
  return flattened;
}

/**
 * Maps a raw catalog product to the shape ProductCard/the homepage carousels
 * already render — reads image, name, price, badge, category and slug
 * straight off the SAME product record, so every field on the returned
 * card belongs to that one product.
 *
 * `id` is set to the product's slug, not its raw `product.id` — several
 * categories independently number their SKUs "product-<prefix>-001", and
 * those short prefixes collide across unrelated categories (e.g. Backpacks
 * and Ballpoint Pens both land on "bp", so `product-bp-001` names two
 * different products). React uses this `id` as the list key in both
 * carousels; a non-unique key there is what let one card's image and
 * another's name get paired together after a resort/reshuffle. Product
 * slugs are globally unique across the whole catalog, so this can't happen.
 */
function toCarouselProduct(product: CategoryProduct, categoryLabel: string): CarouselProduct {
  const slug = product.slug ?? product.id;
  return {
    id: slug,
    name: product.name,
    href: `/customize/${slug}`,
    imageUrl: product.imageUrl,
    priceLines: [product.badge ?? categoryLabel, `₹${product.price}`],
  };
}

type FlatEntry = { product: CategoryProduct; categoryLabel: string };

/**
 * Random, category-diverse fallback selection — used by both homepage
 * carousels while there isn't yet enough real soldCount/createdAt signal
 * to rank by. Picks at most one product per category (shuffled fresh on
 * every call) so the fallback reads as a varied catalog spread rather than
 * one category dominating; only repeats a category if there aren't enough
 * distinct ones left to fill `count`.
 */
function pickRandomDiverseProducts(entries: FlatEntry[], count: number, excludeIds: Set<string> = new Set()): FlatEntry[] {
  // excludeIds holds CarouselProduct.id values, i.e. slugs (see toCarouselProduct) — match on the same slug here.
  const eligible = entries.filter(({ product }) => !excludeIds.has(product.slug ?? product.id));

  const byCategory = new Map<string, FlatEntry[]>();
  for (const entry of eligible) {
    const bucket = byCategory.get(entry.categoryLabel);
    if (bucket) bucket.push(entry);
    else byCategory.set(entry.categoryLabel, [entry]);
  }

  const shuffledCategories = shuffleArray(Array.from(byCategory.values()));
  const picked: FlatEntry[] = [];
  for (const bucket of shuffledCategories) {
    if (picked.length >= count) break;
    picked.push(shuffleArray(bucket)[0]);
  }

  // Fewer distinct categories than `count` — top up with any remaining
  // eligible products (still shuffled; category repeats allowed here).
  if (picked.length < count) {
    const pickedIds = new Set(picked.map((entry) => entry.product.id));
    const remaining = shuffleArray(eligible.filter((entry) => !pickedIds.has(entry.product.id)));
    picked.push(...remaining.slice(0, count - picked.length));
  }

  return picked.slice(0, count);
}

/**
 * "Our Most Popular Products": once any product has real sales data
 * (soldCount > 0), ranks the whole catalog by soldCount (desc, ties broken
 * on id) and returns the top `count`. Until then — every product still at
 * its soldCount: 0 default — falls back to a random, category-diverse pick
 * that reshuffles on every call (this route is force-dynamic, so that's
 * every page load) so the homepage doesn't look frozen during a demo.
 * The moment soldCount data starts coming in, this switches to the real
 * ranking automatically — no flag or config to flip.
 */
export async function getMostPopularProducts(count: number): Promise<CarouselProduct[]> {
  const flattened = await flattenActiveProducts();
  const hasSalesSignal = flattened.some(({ product }) => (product.soldCount ?? 0) > 0);

  const selected = hasSalesSignal
    ? [...flattened]
        .sort((a, b) => {
          const soldDiff = (b.product.soldCount ?? 0) - (a.product.soldCount ?? 0);
          return soldDiff !== 0 ? soldDiff : a.product.id.localeCompare(b.product.id);
        })
        .slice(0, count)
    : pickRandomDiverseProducts(flattened, count);

  return selected.map(({ product, categoryLabel }) => toCarouselProduct(product, categoryLabel));
}

/**
 * "Trending Products": once createdAt values actually vary across the
 * catalog (real product-creation signal, not every product sharing one
 * backfilled timestamp), ranks by createdAt (desc, ties broken on id) and
 * returns the newest `count`. Until then, falls back to the same
 * random/diverse pick as getMostPopularProducts — `excludeIds` lets the
 * caller pass in whatever "Most Popular" already picked so the two
 * fallback lists don't show the same products whenever avoidable.
 */
export async function getTrendingProducts(count: number, excludeIds: string[] = []): Promise<CarouselProduct[]> {
  const flattened = await flattenActiveProducts();
  const distinctTimestamps = new Set(
    flattened.map(({ product }) => (product.createdAt ? new Date(product.createdAt).getTime() : 0)),
  );
  const hasRecencySignal = distinctTimestamps.size > 1;

  const selected = hasRecencySignal
    ? [...flattened]
        .sort((a, b) => {
          const aTime = a.product.createdAt ? new Date(a.product.createdAt).getTime() : 0;
          const bTime = b.product.createdAt ? new Date(b.product.createdAt).getTime() : 0;
          const timeDiff = bTime - aTime;
          return timeDiff !== 0 ? timeDiff : a.product.id.localeCompare(b.product.id);
        })
        .slice(0, count)
    : pickRandomDiverseProducts(flattened, count, new Set(excludeIds));

  return selected.map(({ product, categoryLabel }) => toCarouselProduct(product, categoryLabel));
}

/**
 * Finds a single product across the whole catalog by its slug (falling back
 * to id) — mirrors the findProduct() helper every /customize/[slug]-style
 * route used to duplicate locally against the static JSON.
 */
export async function findProductBySlug(
  slug: string,
): Promise<{ product: CategoryProduct; categorySlug: string; categoryLabel: string } | undefined> {
  await dbConnect();
  const doc = await Category.findOne({
    $or: [{ 'products.slug': slug }, { 'products.id': slug }],
  }).lean();
  if (!doc) return undefined;

  const category = toPlain<CategoryPageData>(doc);
  const product = category.products.find((p) => (p.slug ?? p.id) === slug);
  if (!product || product.active !== true) return undefined;

  const categoryLabel = category.breadcrumb[category.breadcrumb.length - 1]?.label ?? category.slug;
  return { product, categorySlug: category.slug, categoryLabel };
}
