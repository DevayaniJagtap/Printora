'use client';

/* ─────────────────────────────────────────────────────────────
   Printora – Recently Viewed: guest (localStorage) history
   Used only while signed out. On sign-in, hooks/useAuth.ts reads
   this once, merges it into MongoDB via mergeLocalRecentlyViewed,
   then clears it — so a guest's browsing history follows them into
   their account instead of being lost.
   ───────────────────────────────────────────────────────────── */

import { upsertRecentlyViewed, RECENTLY_VIEWED_MAX_ITEMS, type RecentlyViewedItem } from './recentlyViewed';

const STORAGE_KEY = 'printora_recently_viewed';

export function readLocalRecentlyViewed(): RecentlyViewedItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalRecentlyViewed(items: RecentlyViewedItem[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

/** Records a guest view, deduping/capping the same way the MongoDB-backed history does. */
export function recordLocalView(item: RecentlyViewedItem): RecentlyViewedItem[] {
  const updated = upsertRecentlyViewed(readLocalRecentlyViewed(), item, RECENTLY_VIEWED_MAX_ITEMS);
  writeLocalRecentlyViewed(updated);
  return updated;
}

export function clearLocalRecentlyViewed(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(STORAGE_KEY);
}
