'use client';

/* ─────────────────────────────────────────────────────────────
   Printora – Recently Viewed tracker
   Mounted once in app/layout.tsx (never per-page). Watches the
   route via usePathname() and records a "view" on every navigation
   that lands on a product detail page. Renders nothing.
   ───────────────────────────────────────────────────────────── */

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { recordProductView } from '@/actions/recentlyViewed';
import { recordLocalView } from '@/lib/recentlyViewedLocalStorage';
import { useAuthContext } from '@/contexts/AuthContext';

export default function RecentlyViewedTracker() {
  const pathname = usePathname();
  const { currentUser } = useAuthContext();
  const lastRecorded = useRef<string | null>(null);

  useEffect(() => {
    if (lastRecorded.current === pathname) return;
    lastRecorded.current = pathname;

    recordProductView(pathname).then((item) => {
      if (!item) return;
      // Signed-in views are already persisted to MongoDB inside the action
      // above; only guests need the localStorage mirror.
      if (!currentUser) recordLocalView(item);
    });
    // currentUser is read at call time on purpose — re-running this effect
    // on every auth change would re-record the current page unnecessarily.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return null;
}
