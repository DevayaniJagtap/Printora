import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getAdminUser, updateUser, updateUserRole, toggleUserDisabled, deleteUser } from '@/actions/admin/users';
import UserEditForm from '@/components/admin/UserEditForm';
import UserAccountControls from '@/components/admin/UserAccountControls';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default async function AdminUserDetailPage({ params }: { params: Promise<{ userId: string }> }) {
  const { userId } = await params;
  const user = await getAdminUser(userId);
  if (!user) notFound();

  return (
    <div>
      <Link href="/admin/users" className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gray-600 hover:text-blue-700">
        <ArrowLeft className="h-4 w-4" /> Back to Users
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          {user.firstName} {user.lastName}
        </h1>
        <p className="mt-1 text-sm text-gray-500">Joined on {formatDate(user.joinedDate)}</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <UserEditForm initialValues={user} onSubmit={updateUser.bind(null, userId)} />
        <UserAccountControls
          initialRole={user.role}
          initialDisabled={user.disabled}
          updateRole={updateUserRole.bind(null, userId)}
          toggleDisabled={toggleUserDisabled.bind(null, userId)}
          deleteAccount={deleteUser.bind(null, userId)}
        />
      </div>
    </div>
  );
}
