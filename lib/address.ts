/* ─────────────────────────────────────────────────────────────
   Printora – Address validators
   Pure — reused by both actions/address.ts (server-side) and
   AddressForm (client-side, for instant inline validation).
   ───────────────────────────────────────────────────────────── */

export function isValidPincode(pincode: string): boolean {
  return /^\d{6}$/.test(pincode.trim());
}
