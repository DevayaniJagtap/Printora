'use server';

import { dbConnect } from '@/lib/mongodb';
import { RecentlyViewed } from '@/models/RecentlyViewed';
import { getSession, withAuth, type AuthGuarded } from '@/lib/session';
import {
  upsertRecentlyViewed,
  mergeRecentlyViewed,
  RECENTLY_VIEWED_MAX_ITEMS,
  type RecentlyViewedItem,
} from '@/lib/recentlyViewed';
import { resolveProductFromPathname } from '@/lib/recentlyViewedRegistry';

async function loadDoc(userId: string) {
  await dbConnect();
  let doc = await RecentlyViewed.findOne({ userId });
  if (!doc) doc = await RecentlyViewed.create({ userId, items: [] });
  return doc;
}

/** Soft read — guests simply see no history, no auth gate (matches getCart/getFavorites). */
export async function getRecentlyViewed(): Promise<RecentlyViewedItem[]> {
  const session = await getSession();
  if (!session) return [];

  await dbConnect();
  const doc = await RecentlyViewed.findOne({ userId: session.userId });
  return doc ? JSON.parse(JSON.stringify(doc.items)) : [];
}

/**
 * Resolves the product shown at `pathname` (if any) and records a view.
 * Called from the client on every product-page navigation — works for both
 * guests and signed-in users. Guests never touch the database here; the
 * resolved item is simply handed back so the client can mirror it into
 * localStorage. Signed-in users get it persisted to MongoDB directly.
 */
export async function recordProductView(pathname: string): Promise<RecentlyViewedItem | null> {
  const resolved = await resolveProductFromPathname(pathname);
  if (!resolved) return null;

  const item: RecentlyViewedItem = { ...resolved, viewedAt: new Date().toISOString() };

  const session = await getSession();
  if (session) {
    // Best-effort: view tracking must never break navigation for the
    // product page it's silently recording in the background.
    try {
      const doc = await loadDoc(session.userId);
      doc.items = upsertRecentlyViewed(doc.items, item, RECENTLY_VIEWED_MAX_ITEMS);
      await doc.save();
    } catch (err) {
      console.error('recordProductView: failed to persist view', err);
    }
  }

  return item;
}

/** Called once right after a successful sign-in to fold guest-browsing history into the account. */
export async function mergeLocalRecentlyViewed(localItems: RecentlyViewedItem[]): Promise<AuthGuarded<RecentlyViewedItem[]>> {
  return withAuth(async (userId) => {
    if (localItems.length === 0) {
      const doc = await loadDoc(userId);
      return JSON.parse(JSON.stringify(doc.items));
    }
    const doc = await loadDoc(userId);
    doc.items = mergeRecentlyViewed(doc.items, localItems, RECENTLY_VIEWED_MAX_ITEMS);
    await doc.save();
    return JSON.parse(JSON.stringify(doc.items));
  });
}
