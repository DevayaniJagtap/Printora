import { navCategories } from '@/app/components/navData';

/** A nav item's slug carries a route prefix (category/, products/, gifts/, pens/, ...) — this strips it down to the bare Category document's own `slug` field. */
function bareSlug(navItemSlug: string): string {
  const segments = navItemSlug.split('/');
  return segments[segments.length - 1];
}

/**
 * Maps every MongoDB category slug reachable from the header mega-nav to the
 * name of its top-level header category (e.g. "Visiting Cards", "Clothing,
 * Caps & Bags"). Derived directly from navData.ts — the single source of
 * truth for the header nav — so this can never drift out of sync with it.
 *
 * A category slug that never appears anywhere in navData.ts (there are a
 * handful in MongoDB, e.g. orphaned/legacy categories not linked from any
 * menu) has no entry here and should be treated as not belonging to any
 * header category.
 */
export const CATEGORY_SLUG_TO_HEADER_GROUP: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (const navCategory of navCategories) {
    if (navCategory.id === 'view-all') continue; // "View All" isn't a product category

    // The hub page's own slug always belongs to its own group.
    if (!(navCategory.slug in map)) map[navCategory.slug] = navCategory.name;

    for (const section of navCategory.sections) {
      for (const item of section.items) {
        const slug = bareSlug(item.slug);
        // First group to claim a slug wins — a handful of slugs are
        // cross-listed under two header groups (e.g. "Custom Caps" appears
        // under both Clothing/Caps/Bags and Polo T-Shirts); each keeps its
        // first, most specific home rather than being counted twice.
        if (!(slug in map)) map[slug] = navCategory.name;
      }
    }
  }
  return map;
})();

/** The 11 real, product-bearing header categories, in header nav order. */
export const HEADER_CATEGORY_NAMES: string[] = navCategories
  .filter((c) => c.id !== 'view-all')
  .map((c) => c.name);
