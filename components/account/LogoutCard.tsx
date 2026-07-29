import { LogOut } from 'lucide-react';
import { signOut } from '@/actions/user';
import { redirect } from 'next/navigation';

async function logoutAction() {
  'use server';
  await signOut();
  redirect('/');
}

export default function LogoutCard() {
  return (
    <form
      action={logoutAction}
      className="flex flex-col justify-center rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.06)] transition hover:shadow-[0_8px_24px_rgba(15,23,42,0.10)]"
    >
      <button type="submit" className="flex items-center gap-3 text-left">
        <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-rose-50 text-rose-600">
          <LogOut className="h-5 w-5" />
        </span>
        <h3 className="text-[16px] font-bold text-slate-900 hover:text-rose-700 hover:underline">Logout</h3>
      </button>
      <p className="mt-4 border-t border-slate-100 pt-4 text-[13.5px] text-slate-500">
        Sign out of your Printora account on this device.
      </p>
    </form>
  );
}
