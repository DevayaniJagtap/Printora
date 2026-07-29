/* ─────────────────────────────────────────────────────────────
   Printora – Recently Viewed Products
   Pure, framework-agnostic helpers shared by the client (guest
   localStorage history) and actions/recentlyViewed.ts (the
   MongoDB-backed history for signed-in users), so the dedupe/cap
   logic lives in exactly one place.
   ───────────────────────────────────────────────────────────── */

export interface RecentlyViewedItem {
  productId: string;
  slug: string;
  title: string;
  category: string;
  image: string;
  price: number;
  route: string;
  viewedAt: string;
}

/** Everything needed to build a RecentlyViewedItem except the timestamp, which is stamped at record time. */
export type RecentlyViewedInput = Omit<RecentlyViewedItem, 'viewedAt'>;

export const RECENTLY_VIEWED_MAX_ITEMS = 20;

/**
 * Inserts/moves `newItem` to the front of the list. If the same product
 * (by productId) is already present, its old entry is dropped first — so
 * re-viewing a product updates its timestamp and moves it to the top
 * instead of creating a duplicate.
 */
export function upsertRecentlyViewed(
  items: RecentlyViewedItem[],
  newItem: RecentlyViewedItem,
  max = RECENTLY_VIEWED_MAX_ITEMS,
): RecentlyViewedItem[] {
  const withoutExisting = items.filter((it) => it.productId !== newItem.productId);
  return [newItem, ...withoutExisting].slice(0, max);
}

/**
 * Merges a guest's localStorage history into an account's existing history
 * (called once, right after sign-in). Same product in both lists keeps
 * whichever copy was viewed more recently; result is sorted newest-first
 * and capped.
 */
export function mergeRecentlyViewed(
  serverItems: RecentlyViewedItem[],
  localItems: RecentlyViewedItem[],
  max = RECENTLY_VIEWED_MAX_ITEMS,
): RecentlyViewedItem[] {
  const byProductId = new Map<string, RecentlyViewedItem>();

  for (const item of [...serverItems, ...localItems]) {
    const existing = byProductId.get(item.productId);
    if (!existing || new Date(item.viewedAt).getTime() > new Date(existing.viewedAt).getTime()) {
      byProductId.set(item.productId, item);
    }
  }

  return Array.from(byProductId.values())
    .sort((a, b) => new Date(b.viewedAt).getTime() - new Date(a.viewedAt).getTime())
    .slice(0, max);
}
