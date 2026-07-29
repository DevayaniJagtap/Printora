/* ─────────────────────────────────────────────────────────────
   Printora – Design stage geometry
   One fixed logical canvas size for every product — kept simple
   deliberately; per-product print-area geometry is out of scope.
   ───────────────────────────────────────────────────────────── */

export const STAGE_SIZE = 640;
export const SAFE_AREA_INSET = 96; // px of margin on each side
export const SAFE_AREA_SIZE = STAGE_SIZE - SAFE_AREA_INSET * 2;

export function generateLayerId(): string {
  return `layer_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
