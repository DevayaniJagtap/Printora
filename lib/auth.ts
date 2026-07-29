/* ─────────────────────────────────────────────────────────────
   Printora – Auth validators
   Pure, framework-agnostic — reused by both actions/user.ts
   (server-side) and the auth forms (client-side, for instant
   inline validation before the Server Action round-trip).
   ───────────────────────────────────────────────────────────── */

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidPassword(password: string): boolean {
  return password.length >= 8;
}
