import { redirect } from 'next/navigation';
import { getSession } from './session';

/**
 * Protects admin pages.
 * Redirects to login if user is not signed in.
 * Redirects to home if signed in but not an admin.
 */
export async function requireAdmin() {
  const session = await getSession();

  if (!session) {
    redirect('/admin/login');
  }

  if (session.role !== 'admin') {
    redirect('/admin/login');
  }

  return session;
}