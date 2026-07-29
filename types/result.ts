/** Shared success/error result shape used across the localStorage-backed lib/* utilities. */
export type Result<T = void> =
  | { success: true; data: T }
  | { success: false; error: string };
