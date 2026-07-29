/* ─────────────────────────────────────────────────────────────
   Printora – Shuffle utility
   Generic, reusable random-selection helpers. Not tied to products —
   any homepage section that needs "N random items from a list" can
   reuse getRandomItems().
   ───────────────────────────────────────────────────────────── */

/** Returns a new array with every element of `items` in random order (Fisher–Yates). Does not mutate the input. */
export function shuffleArray<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Returns up to `count` random, non-duplicate items from `items`. If `items` has `count` or fewer entries, all of them are returned (shuffled). */
export function getRandomItems<T>(items: T[], count: number): T[] {
  return shuffleArray(items).slice(0, count);
}
