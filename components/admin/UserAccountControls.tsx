'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import type { UserRole } from '@/actions/admin/users';
import type { Result } from '@/types/result';

export default function UserAccountControls({
  initialRole,
  initialDisabled,
  updateRole,
  toggleDisabled,
  deleteAccount,
}: {
  initialRole: UserRole;
  initialDisabled: boolean;
  updateRole: (role: UserRole) => Promise<Result<void>>;
  toggleDisabled: (disabled: boolean) => Promise<Result<void>>;
  deleteAccount: () => Promise<Result<void>>;
}) {
  const router = useRouter();

  const [role, setRole] = useState(initialRole);
  const [disabled, setDisabled] = useState(initialDisabled);
  const [roleError, setRoleError] = useState<string | null>(null);
  const [disabledError, setDisabledError] = useState<string | null>(null);
  const [isSavingRole, setIsSavingRole] = useState(false);
  const [isTogglingDisabled, setIsTogglingDisabled] = useState(false);

  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  async function handleRoleChange(next: UserRole) {
    const previous = role;
    setRole(next);
    setRoleError(null);
    setIsSavingRole(true);

    const result = await updateRole(next);

    setIsSavingRole(false);
    if (!result.success) {
      setRole(previous);
      setRoleError(result.error);
    }
  }

  async function handleToggleDisabled() {
    const next = !disabled;
    setDisabled(next);
    setDisabledError(null);
    setIsTogglingDisabled(true);

    const result = await toggleDisabled(next);

    setIsTogglingDisabled(false);
    if (!result.success) {
      setDisabled(!next);
      setDisabledError(result.error);
    }
  }

  async function handleDeleteConfirmed() {
    setIsDeleting(true);
    setDeleteError(null);

    const result = await deleteAccount();

    setIsDeleting(false);
    if (!result.success) {
      setDeleteError(result.error);
      return;
    }
    setConfirmingDelete(false);
    router.push('/admin/users');
  }

  return (
    <section className="rounded-xl bg-white p-6 shadow">
      <h2 className="mb-4 text-lg font-semibold">Account Controls</h2>

      <div className="flex flex-col gap-5">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Role</label>
          <div className="flex items-center gap-3">
            <select
              value={role}
              onChange={(e) => handleRoleChange(e.target.value as UserRole)}
              disabled={isSavingRole}
              className="rounded-md border border-gray-300 px-3 py-2 text-sm font-medium capitalize outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 disabled:opacity-60"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
            {isSavingRole && <span className="text-sm text-gray-500">Saving…</span>}
          </div>
          {roleError && <p className="mt-1.5 text-sm text-red-600">{roleError}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Account status</label>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleToggleDisabled}
              disabled={isTogglingDisabled}
              aria-label={disabled ? 'Enable account' : 'Disable account'}
              className={`relative h-6 w-11 rounded-full transition disabled:opacity-60 ${
                disabled ? 'bg-gray-300' : 'bg-green-500'
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${
                  disabled ? 'left-0.5' : 'left-5'
                }`}
              />
            </button>
            <span className="text-sm text-gray-600">{disabled ? 'Disabled' : 'Active'}</span>
          </div>
          {disabledError && <p className="mt-1.5 text-sm text-red-600">{disabledError}</p>}
        </div>

        <div className="border-t pt-5">
          <button
            type="button"
            onClick={() => {
              setDeleteError(null);
              setConfirmingDelete(true);
            }}
            className="rounded-md border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
          >
            Delete User
          </button>
        </div>
      </div>

      <ConfirmDialog
        open={confirmingDelete}
        title="Delete user"
        message={deleteError ?? 'Are you sure you want to permanently delete this user? This cannot be undone.'}
        confirmLabel="Delete"
        danger
        isSubmitting={isDeleting}
        onConfirm={handleDeleteConfirmed}
        onCancel={() => {
          setConfirmingDelete(false);
          setDeleteError(null);
        }}
      />
    </section>
  );
}
