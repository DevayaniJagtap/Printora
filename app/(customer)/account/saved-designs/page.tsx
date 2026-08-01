import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, Palette } from 'lucide-react';
import { getCurrentUser } from '@/actions/user';

export default async function SavedDesignsPage() {
  const currentUser = await getCurrentUser();
  if (!currentUser) redirect('/signin?redirect=/account/saved-designs');

  return (
    <main className="mx-auto w-full max-w-[900px] px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/account" className="mb-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-slate-600 hover:text-blue-700">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Your Account
      </Link>

      <h1 className="text-[26px] font-bold text-slate-900">Saved Designs</h1>
      <p className="mt-1 text-[14px] text-slate-500">Designs you save while customizing a product will appear here.</p>

      <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 py-20 text-center">
        <Palette className="h-10 w-10 text-slate-300" />
        <p className="mt-4 text-[17px] font-semibold text-slate-700">You haven&apos;t saved any designs yet</p>
        <p className="mt-1.5 max-w-sm text-[14px] text-slate-500">
          Start customizing a product and save your design to come back to it later.
        </p>
        <Link href="/" className="mt-6 rounded-xl bg-[#2563EB] px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-blue-700">
          Browse Products
        </Link>
      </div>
    </main>
  );
}
