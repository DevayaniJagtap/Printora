'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  deleteProduct,
  getAdminCategoryOptions,
  getAdminProducts,
  toggleProductActive,
  type AdminCategoryOption,
  type AdminProductListItem,
} from '@/actions/admin/products';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import Pagination from '@/components/admin/Pagination';

function formatMoney(amount: number, currency: string): string {
  const symbol = currency === 'INR' ? '₹' : `${currency} `;
  return `${symbol}${amount.toLocaleString('en-IN')}`;
}

const PAGE_SIZE = 20;

export default function AdminProductsPage() {
  const [products, setProducts] = useState<AdminProductListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [categories, setCategories] = useState<AdminCategoryOption[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [categorySlug, setCategorySlug] = useState('');
  const [page, setPage] = useState(1);

  const [pendingDelete, setPendingDelete] = useState<AdminProductListItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Debounce the search box so we don't hit the server on every keystroke.
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput);
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    getAdminCategoryOptions().catch(() => undefined).then((result) => result && setCategories(result));
  }, []);

  async function refresh() {
    setIsLoading(true);
    setLoadError(null);
    try {
      const result = await getAdminProducts({ search, categorySlug: categorySlug || undefined, page, pageSize: PAGE_SIZE });
      setProducts(result.products);
      setTotal(result.total);
    } catch {
      setLoadError('Failed to load products. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- refetch on filter change needs a loading flag
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, categorySlug, page]);

  async function handleToggleActive(product: AdminProductListItem) {
    setTogglingId(product.id);
    const result = await toggleProductActive(product.categorySlug, product.id, !product.active);
    if (result.success) {
      setProducts((current) =>
        current.map((p) => (p.id === product.id && p.categorySlug === product.categorySlug ? { ...p, active: !p.active } : p)),
      );
    }
    setTogglingId(null);
  }

  async function handleDeleteConfirmed() {
    if (!pendingDelete) return;
    setIsDeleting(true);
    const result = await deleteProduct(pendingDelete.categorySlug, pendingDelete.id);
    setIsDeleting(false);
    setPendingDelete(null);
    if (result.success) refresh();
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Products</h1>
        <Link
          href="/admin/products/new"
          className="rounded-md bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          + Add Product
        </Link>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search products by name…"
          className="w-full max-w-xs rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        />
        <select
          value={categorySlug}
          onChange={(e) => {
            setCategorySlug(e.target.value);
            setPage(1);
          }}
          className="rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        >
          <option value="">All categories</option>
          {categories.map((cat) => (
            <option key={cat.slug} value={cat.slug}>
              {cat.label}
            </option>
          ))}
        </select>
      </div>

      {loadError && (
        <div className="mb-4 flex items-center justify-between rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">
          <span>{loadError}</span>
          <button type="button" onClick={refresh} className="font-semibold underline">
            Retry
          </button>
        </div>
      )}

      <div className="rounded-xl bg-white shadow">
        {isLoading ? (
          <p className="p-6 text-gray-500">Loading…</p>
        ) : loadError ? null : products.length === 0 ? (
          <p className="p-6 text-gray-500">No products found.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-gray-500">
                <th className="px-6 py-3 font-medium">Image</th>
                <th className="px-6 py-3 font-medium">Name</th>
                <th className="px-6 py-3 font-medium">Category</th>
                <th className="px-6 py-3 font-medium">Price</th>
                <th className="px-6 py-3 font-medium">Active</th>
                <th className="px-6 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={`${product.categorySlug}-${product.id}`} className="border-b last:border-0">
                  <td className="px-6 py-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="h-12 w-12 rounded-md border object-cover"
                    />
                  </td>
                  <td className="px-6 py-3 font-medium">{product.name}</td>
                  <td className="px-6 py-3 text-gray-600">{product.categoryLabel}</td>
                  <td className="px-6 py-3">{formatMoney(product.price, product.currency)}</td>
                  <td className="px-6 py-3">
                    <button
                      type="button"
                      onClick={() => handleToggleActive(product)}
                      disabled={togglingId === product.id}
                      aria-label={product.active ? 'Disable product' : 'Enable product'}
                      className={`relative h-6 w-11 rounded-full transition disabled:opacity-60 ${
                        product.active ? 'bg-green-500' : 'bg-gray-300'
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${
                          product.active ? 'left-5' : 'left-0.5'
                        }`}
                      />
                    </button>
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex justify-end gap-3">
                      <Link
                        href={`/admin/products/${product.categorySlug}/${product.id}/edit`}
                        className="font-medium text-blue-600 hover:underline"
                      >
                        Edit
                      </Link>
                      <button
                        type="button"
                        onClick={() => setPendingDelete(product)}
                        className="font-medium text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <Pagination page={page} pageSize={PAGE_SIZE} total={total} onPageChange={setPage} />
      </div>

      <ConfirmDialog
        open={!!pendingDelete}
        title="Delete product"
        message={`Are you sure you want to delete "${pendingDelete?.name}"? This cannot be undone.`}
        confirmLabel="Delete"
        danger
        isSubmitting={isDeleting}
        onConfirm={handleDeleteConfirmed}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
