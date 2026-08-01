/* The one Route Handler this app needs: OAuth providers redirect the
   browser back here (e.g. /api/auth/callback/google) with a real HTTP
   request, which a Server Action cannot receive — NextAuth requires this
   exact catch-all mount point. Everything else in the app still goes
   through Server Actions; this file only wires up NextAuth's own handlers. */
import { handlers } from '@/auth';

export const { GET, POST } = handlers;
