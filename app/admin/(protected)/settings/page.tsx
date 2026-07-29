'use client';

import { useEffect, useState } from 'react';
import { getSettings, updateSettings, type SiteSettings } from '@/actions/admin/settings';

const EMPTY: SiteSettings = {
  websiteName: '',
  contactEmail: '',
  supportNumber: '',
  currency: 'INR',
  deliveryCharges: 0,
  taxPercentage: 0,
};

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings>(EMPTY);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    getSettings()
      .then((result) => setSettings(result))
      .catch(() => setLoadError('Failed to load settings. Please refresh the page.'))
      .finally(() => setIsLoading(false));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaved(false);
    setIsSubmitting(true);

    const result = await updateSettings(settings);

    setIsSubmitting(false);
    if (!result.success) {
      setError(result.error);
      return;
    }
    setSaved(true);
  }

  if (isLoading) {
    return (
      <div>
        <h1 className="mb-8 text-3xl font-bold">Settings</h1>
        <p className="text-gray-500">Loading…</p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div>
        <h1 className="mb-8 text-3xl font-bold">Settings</h1>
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
      <h1 className="mb-8 text-3xl font-bold">Settings</h1>

      <form onSubmit={handleSubmit} className="max-w-2xl space-y-5 rounded-xl bg-white p-6 shadow">
        {error && <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
        {saved && <div className="rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">Saved.</div>}

        <div>
          <label htmlFor="websiteName" className="mb-1.5 block text-sm font-medium text-gray-700">Website name</label>
          <input
            id="websiteName"
            type="text"
            value={settings.websiteName}
            onChange={(e) => setSettings({ ...settings, websiteName: e.target.value })}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div>
          <label htmlFor="contactEmail" className="mb-1.5 block text-sm font-medium text-gray-700">Contact email</label>
          <input
            id="contactEmail"
            type="email"
            value={settings.contactEmail}
            onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div>
          <label htmlFor="supportNumber" className="mb-1.5 block text-sm font-medium text-gray-700">Support number</label>
          <input
            id="supportNumber"
            type="text"
            value={settings.supportNumber}
            onChange={(e) => setSettings({ ...settings, supportNumber: e.target.value })}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label htmlFor="currency" className="mb-1.5 block text-sm font-medium text-gray-700">Currency</label>
            <input
              id="currency"
              type="text"
              value={settings.currency}
              onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="deliveryCharges" className="mb-1.5 block text-sm font-medium text-gray-700">Delivery charges</label>
            <input
              id="deliveryCharges"
              type="number"
              min="0"
              step="0.01"
              value={settings.deliveryCharges}
              onChange={(e) => setSettings({ ...settings, deliveryCharges: parseFloat(e.target.value) || 0 })}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="taxPercentage" className="mb-1.5 block text-sm font-medium text-gray-700">Tax (%)</label>
            <input
              id="taxPercentage"
              type="number"
              min="0"
              max="100"
              step="0.01"
              value={settings.taxPercentage}
              onChange={(e) => setSettings({ ...settings, taxPercentage: parseFloat(e.target.value) || 0 })}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        <p className="text-xs text-gray-400">
          These values are stored for admin reference only — the live checkout still uses its own fixed pricing logic.
        </p>

        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Saving…' : 'Save Settings'}
          </button>
        </div>
      </form>
    </div>
  );
}
