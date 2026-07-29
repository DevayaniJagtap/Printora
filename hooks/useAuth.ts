'use client';

import { useRouter } from 'next/navigation';
import { useAuthContext } from '@/contexts/AuthContext';
import * as userActions from '@/actions/user';
import { mergeLocalRecentlyViewed } from '@/actions/recentlyViewed';
import { readLocalRecentlyViewed, clearLocalRecentlyViewed } from '@/lib/recentlyViewedLocalStorage';
import type { AuthResult, CurrentUser, SignInInput, SignUpInput } from '@/types/auth';

interface UseAuthValue {
  currentUser: CurrentUser | null;
  isLoading: boolean;
  signIn: (input: SignInInput) => Promise<AuthResult<CurrentUser>>;
  signUp: (input: SignUpInput) => Promise<AuthResult<{ userId: string }>>;
  signOut: () => Promise<void>;
  requestPasswordReset: (email: string) => Promise<AuthResult<{ resetToken: string; expiresAt: string }>>;
  completePasswordReset: (token: string, newPassword: string, confirmPassword: string) => Promise<AuthResult<void>>;
}

/** Thin orchestration layer: calls the Server Actions in actions/user.ts and keeps AuthContext in sync. */
export function useAuth(): UseAuthValue {
  const { currentUser, isLoading, refreshSession } = useAuthContext();
  const router = useRouter();

  async function signIn(input: SignInInput) {
    const result = await userActions.signIn(input);
    if (result.success) {
      await refreshSession();
      // Fold this browser's guest-viewing history into the account, then
      // drop it locally — from here on the account's MongoDB history is
      // the single source of truth for this user.
      const localHistory = readLocalRecentlyViewed();
      await mergeLocalRecentlyViewed(localHistory);
      clearLocalRecentlyViewed();
    }
    return result;
  }

  async function signUp(input: SignUpInput) {
    return userActions.signUp(input);
  }

  async function signOut() {
    await userActions.signOut();
    await refreshSession();
    router.push('/');
  }

  async function requestPasswordReset(email: string) {
    return userActions.requestPasswordReset(email);
  }

  async function completePasswordReset(token: string, newPassword: string, confirmPassword: string) {
    return userActions.resetPassword(token, newPassword, confirmPassword);
  }

  return { currentUser, isLoading, signIn, signUp, signOut, requestPasswordReset, completePasswordReset };
}
