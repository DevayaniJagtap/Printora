/* ─────────────────────────────────────────────────────────────
   Printora – Auth types
   Shaped to match a future REST payload 1:1 — when localStorage
   is swapped for real API calls, these interfaces don't change.
   ───────────────────────────────────────────────────────────── */

export interface User {
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  /** Plaintext in this localStorage-only demo — a real backend would hash this server-side. */
  password: string;
  createdAt: string;
}

export interface CurrentUser {
  userId: string;
  name: string;
  email: string;
  /** Avatar URL from an OAuth provider — absent for credentials accounts. */
  image?: string | null;
  isLoggedIn: true;
}

export interface ResetToken {
  resetToken: string;
  email: string;
  /** ISO timestamp the token stops being valid (created + 30 minutes). */
  expiresAt: string;
}

export interface SignInInput {
  email: string;
  password: string;
}

export interface SignUpInput {
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  password: string;
  confirmPassword: string;
}

export type AuthResult<T = void> =
  | { success: true; data: T }
  | { success: false; error: string };
