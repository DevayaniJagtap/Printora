import Link from 'next/link';
import { FolderTree } from 'lucide-react';
import { getAdminCategories } from '@/actions/admin/categories';

export default async function AdminCategoriesPage() {
  const categories = await getAdminCategories();

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-bold tracking-tight text-[#0F172A]">Categories</h1>
          <p className="mt-1 text-[14px] text-[#64748B]">
            {categories.length} categor{categories.length === 1 ? 'y' : 'ies'} in the Printora catalog.
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]">
              <th className="px-6 py-3.5 font-medium">Category</th>
              <th className="px-6 py-3.5 font-medium">Slug</th>
              <th className="px-6 py-3.5 font-medium text-right">Total products</th>
              <th className="px-6 py-3.5 font-medium text-right">Active products</th>
              <th className="px-6 py-3.5 font-medium text-right">Manage</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr key={category.slug} className="border-b border-[#F1F5F9] last:border-0 hover:bg-[#F8FAFC]">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2.5 font-medium text-[#0F172A]">
                    <FolderTree className="h-4 w-4 flex-none text-blue-600" />
                    {category.name}
                  </div>
                </td>
                <td className="px-6 py-4 text-[#64748B]">{category.slug}</td>
                <td className="px-6 py-4 text-right text-[#0F172A]">{category.totalProducts}</td>
                <td className="px-6 py-4 text-right">
                  <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700">
                    {category.activeProducts}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <Link
                    href="/admin/products"
                    className="font-semibold text-blue-600 transition hover:text-blue-700 hover:underline"
                  >
                    View products
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
