'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { deleteUser, getAdminUsers, toggleUserDisabled, type AdminUserListItem, type UserRole } from '@/actions/admin/users';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import Pagination from '@/components/admin/Pagination';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

const PAGE_SIZE = 20;

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUserListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [role, setRole] = useState<UserRole | ''>('');
  const [page, setPage] = useState(1);

  const [pendingDelete, setPendingDelete] = useState<AdminUserListItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [toggleError, setToggleError] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput);
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [searchInput]);

  async function refresh() {
    setIsLoading(true);
    setLoadError(null);
    try {
      const result = await getAdminUsers({ search, role: role || undefined, page, pageSize: PAGE_SIZE });
      setUsers(result.users);
      setTotal(result.total);
    } catch {
      setLoadError('Failed to load users. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- refetch on filter change needs a loading flag
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, role, page]);

  async function handleToggleDisabled(user: AdminUserListItem) {
    setTogglingId(user.id);
    setToggleError(null);
    const result = await toggleUserDisabled(user.id, !user.disabled);
    if (result.success) {
      setUsers((current) => current.map((u) => (u.id === user.id ? { ...u, disabled: !u.disabled } : u)));
    } else {
      setToggleError(result.error);
    }
    setTogglingId(null);
  }

  async function handleDeleteConfirmed() {
    if (!pendingDelete) return;
    setIsDeleting(true);
    setDeleteError(null);
    const result = await deleteUser(pendingDelete.id);
    setIsDeleting(false);
    if (!result.success) {
      setDeleteError(result.error);
      return;
    }
    setPendingDelete(null);
    refresh();
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Users</h1>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search by name or email…"
          className="w-full max-w-xs rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        />
        <select
          value={role}
          onChange={(e) => {
            setRole(e.target.value as UserRole | '');
            setPage(1);
          }}
          className="rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        >
          <option value="">All roles</option>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {toggleError && <p className="mb-4 rounded-md bg-red-50 px-4 py-2 text-sm text-red-700">{toggleError}</p>}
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
        ) : loadError ? null : users.length === 0 ? (
          <p className="p-6 text-gray-500">No users found.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-gray-500">
                <th className="px-6 py-3 font-medium">Name</th>
                <th className="px-6 py-3 font-medium">Email</th>
                <th className="px-6 py-3 font-medium">Mobile</th>
                <th className="px-6 py-3 font-medium">Role</th>
                <th className="px-6 py-3 font-medium">Joined</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b last:border-0">
                  <td className="px-6 py-3 font-medium">{user.name || 'Unnamed'}</td>
                  <td className="px-6 py-3 text-gray-600">{user.email}</td>
                  <td className="px-6 py-3 text-gray-600">{user.mobile}</td>
                  <td className="px-6 py-3">
                    <span
                      className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                        user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-gray-600">{formatDate(user.joinedDate)}</td>
                  <td className="px-6 py-3">
                    <button
                      type="button"
                      onClick={() => handleToggleDisabled(user)}
                      disabled={togglingId === user.id}
                      aria-label={user.disabled ? 'Enable user' : 'Disable user'}
                      className={`relative h-6 w-11 rounded-full transition disabled:opacity-60 ${
                        user.disabled ? 'bg-gray-300' : 'bg-green-500'
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${
                          user.disabled ? 'left-0.5' : 'left-5'
                        }`}
                      />
                    </button>
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex justify-end gap-3">
                      <Link href={`/admin/users/${user.id}`} className="font-medium text-blue-600 hover:underline">
                        View
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setDeleteError(null);
                          setPendingDelete(user);
                        }}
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
        title="Delete user"
        message={
          deleteError ??
          `Are you sure you want to delete "${pendingDelete?.name}"? This cannot be undone.`
        }
        confirmLabel="Delete"
        danger
        isSubmitting={isDeleting}
        onConfirm={handleDeleteConfirmed}
        onCancel={() => {
          setPendingDelete(null);
          setDeleteError(null);
        }}
      />
    </div>
  );
}
