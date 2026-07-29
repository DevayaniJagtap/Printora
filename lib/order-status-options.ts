/**
 * Plain value mirrors of models/Order.ts's ORDER_STATUSES / PAYMENT_STATUSES.
 * Client components can't import models/Order.ts directly (it pulls in
 * mongoose), so this file re-declares the same literal values for use in
 * admin UI selects/badges. Keep in sync with models/Order.ts.
 */
export const ORDER_STATUS_OPTIONS = ['placed', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'] as const;

export const PAYMENT_STATUS_OPTIONS = ['pending', 'paid', 'failed', 'refunded'] as const;
