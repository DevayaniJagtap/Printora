'use server';

/* ─────────────────────────────────────────────────────────────
   Printora Admin – Activity Log
   logActivity() is called internally from other admin Server Action
   files (products/orders/users) right after a mutation succeeds — it
   is never bound to a client component itself. Logging failures are
   swallowed so a logging hiccup can never break the underlying
   product/order/user mutation that triggered it.
   ───────────────────────────────────────────────────────────── */

import { dbConnect } from '@/lib/mongodb';
import { requireAdmin } from '@/lib/admin';
import { ActivityLog, type ActivityAction } from '@/models/ActivityLog';
import { User } from '@/models/User';

export async function logActivity(actorId: string, action: ActivityAction, targetLabel: string, details?: string): Promise<void> {
  try {
    await dbConnect();
    const actor = await User.findById(actorId).select('firstName lastName').lean();
    const actorName = actor ? `${actor.firstName} ${actor.lastName}`.trim() : 'Unknown admin';

    await ActivityLog.create({
      actorId,
      actorName,
      action,
      targetLabel,
      details,
      createdAt: new Date().toISOString(),
    });
  } catch {
    // Best-effort only — never let logging break the calling mutation.
  }
}

/* ── List (for the Activity Log page) ──────────────────────────── */

export interface ActivityLogEntry {
  id: string;
  actorName: string;
  action: ActivityAction;
  targetLabel: string;
  details?: string;
  createdAt: string;
}

export interface ActivityLogResult {
  entries: ActivityLogEntry[];
  total: number;
  page: number;
  pageSize: number;
}

const PAGE_SIZE_DEFAULT = 25;

export async function getActivityLog(params: { page?: number; pageSize?: number }): Promise<ActivityLogResult> {
  await requireAdmin();
  await dbConnect();

  const page = Math.max(1, params.page ?? 1);
  const pageSize = params.pageSize ?? PAGE_SIZE_DEFAULT;

  const [docs, total] = await Promise.all([
    ActivityLog.find({})
      .sort({ createdAt: -1 })
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .lean(),
    ActivityLog.countDocuments(),
  ]);

  const entries: ActivityLogEntry[] = docs.map((doc) => ({
    id: doc._id.toString(),
    actorName: doc.actorName,
    action: doc.action,
    targetLabel: doc.targetLabel,
    details: doc.details,
    createdAt: doc.createdAt,
  }));

  return { entries, total, page, pageSize };
}
