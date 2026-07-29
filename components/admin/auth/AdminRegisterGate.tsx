'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Loader2, ShieldAlert } from 'lucide-react';
import { adminExists } from '@/actions/admin/auth';
import AdminRegisterForm from './AdminRegisterForm';

/**
 * Checks whether an admin account already exists client-side (on mount)
 * rather than in the page's own async Server Component render — an async
 * Server Component that conditionally renders two different subtrees gets
 * stuck mid-stream in this environment, so the branch happens here instead.
 */
export default function AdminRegisterGate() {
  const [status, setStatus] = useState<'checking' | 'exists' | 'available'>('checking');

  useEffect(() => {
    adminExists().then((exists) => setStatus(exists ? 'exists' : 'available'));
  }, []);

  if (status === 'checking') {
    return (
      <div className="flex items-center justify-center py-10">
        <Loader2 className="h-5 w-5 animate-spin text-slate-400" />
      </div>
    );
  }

  if (status === 'exists') {
    return (
      <div className="flex flex-col items-center py-2 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/10 ring-4 ring-amber-500/10">
          <ShieldAlert className="h-7 w-7 text-amber-400" strokeWidth={2} />
        </div>
        <p className="text-[14px] leading-6 text-slate-300">
          Administrator account already exists. Please log in.
        </p>
        <Link
          href="/admin/login"
          className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-blue-600 py-3.5 text-[15px] font-semibold text-white shadow-lg shadow-blue-900/30 transition hover:bg-blue-500"
        >
          Go to Login
        </Link>
      </div>
    );
  }

  return <AdminRegisterForm />;
}
