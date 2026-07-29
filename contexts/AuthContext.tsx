'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { getCurrentUser } from '@/actions/user';
import type { CurrentUser } from '@/types/auth';

interface AuthContextValue {
  currentUser: CurrentUser | null;
  /** True until the initial session check (Server Action call) has completed. */
  isLoading: boolean;
  /** Re-reads the session from MongoDB via a Server Action — call after any sign-in/out/register. */
  refreshSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Read after mount only — keeps server and first client render identical
  // (logged-out) so there is no hydration mismatch, then confirms the real
  // session with the server via a Server Action.
  useEffect(() => {
    getCurrentUser()
      .then(setCurrentUser)
      .finally(() => setIsLoading(false));
  }, []);

  async function refreshSession() {
    setCurrentUser(await getCurrentUser());
  }

  return (
    <AuthContext.Provider value={{ currentUser, isLoading, refreshSession }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuthContext must be used within an AuthProvider');
  return ctx;
}
