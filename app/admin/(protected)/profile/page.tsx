'use client';

import { useEffect, useState } from 'react';
import { getProfile, updateProfile } from '@/actions/user';
import ChangePasswordForm from '@/components/admin/ChangePasswordForm';

export default function AdminProfilePage() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    getProfile()
      .then((result) => {
        if (result.ok) {
          setFirstName(result.data.firstName);
          setLastName(result.data.lastName);
          setMobile(result.data.mobile);
          setEmail(result.data.email);
        } else {
          setLoadError('Your session has expired. Please sign in again.');
        }
      })
      .catch(() => setLoadError('Failed to load your profile. Please refresh the page.'))
      .finally(() => setIsLoading(false));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaved(false);
    setIsSubmitting(true);

    const result = await updateProfile({ firstName, lastName, mobile });

    setIsSubmitting(false);
    if (!result.ok) {
      setError('Your session has expired. Please sign in again.');
      return;
    }
    if (!result.data.success) {
      setError(result.data.error);
      return;
    }
    setSaved(true);
  }

  if (isLoading) {
    return (
      <div>
        <h1 className="mb-8 text-3xl font-bold">My Profile</h1>
        <p className="text-gray-500">Loading…</p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div>
        <h1 className="mb-8 text-3xl font-bold">My Profile</h1>
        <div className="flex items-center justify-between rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">
          <span>{loadError}</span>
          <button type="button" onClick={() => window.location.reload()} className="font-semibold underline">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold">My Profile</h1>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <form onSubmit={handleSubmit} className="space-y-5 rounded-xl bg-white p-6 shadow">
          <h2 className="text-lg font-semibold">Profile Details</h2>

          {error && <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
          {saved && <div className="rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">Saved.</div>}

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Email</label>
            <p className="rounded-md border border-gray-100 bg-gray-50 px-3 py-2 text-sm text-gray-500">{email}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="firstName" className="mb-1.5 block text-sm font-medium text-gray-700">First name</label>
              <input
                id="firstName"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label htmlFor="lastName" className="mb-1.5 block text-sm font-medium text-gray-700">Last name</label>
              <input
                id="lastName"
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label htmlFor="mobile" className="mb-1.5 block text-sm font-medium text-gray-700">Mobile</label>
            <input
              id="mobile"
              type="text"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? 'Saving…' : 'Save Changes'}
            </button>
          </div>
        </form>

        <ChangePasswordForm />
      </div>
    </div>
  );
}
