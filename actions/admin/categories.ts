'use server';

import { dbConnect } from '@/lib/mongodb';
import { requireAdmin } from '@/lib/admin';
import { Category } from '@/models/Category';

export interface AdminCategoryListItem {
  slug: string;
  name: string;
  totalProducts: number;
  activeProducts: number;
}

export async function getAdminCategories(): Promise<AdminCategoryListItem[]> {
  await requireAdmin();
  await dbConnect();

  const docs = await Category.find({}).select('slug breadcrumb products').lean();

  return docs
    .map((doc) => {
      const products = (doc.products ?? []) as { active?: boolean }[];
      return {
        slug: doc.slug,
        name: doc.breadcrumb?.[doc.breadcrumb.length - 1]?.label ?? doc.slug,
        totalProducts: products.length,
        activeProducts: products.filter((p) => p.active !== false).length,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}
