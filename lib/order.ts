/* ─────────────────────────────────────────────────────────────
   Printora – Order utility
   Pure — reused by actions/order.ts (server-side persistence).
   ───────────────────────────────────────────────────────────── */

export function generateOrderId(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randPart = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `PR-${datePart}-${randPart}`;
}
