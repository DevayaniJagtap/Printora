'use server';

/* ─────────────────────────────────────────────────────────────
   Printora Admin – Product Management
   Operates entirely on Category.products[] — the same embedded
   array the live website reads (actions/catalog.ts) — never the
   standalone Product collection. Every export is gated by
   requireAdmin().
   ───────────────────────────────────────────────────────────── */

import { dbConnect } from '@/lib/mongodb';
import { requireAdmin } from '@/lib/admin';
import { Category } from '@/models/Category';
import { logActivity } from '@/actions/admin/activity';
import type { Result } from '@/types/result';

const PAGE_SIZE_DEFAULT = 20;

function toPlain<T>(doc: unknown): T {
  const plain = JSON.parse(JSON.stringify(doc));
  if (plain && typeof plain === 'object') {
    delete (plain as Record<string, unknown>)._id;
    delete (plain as Record<string, unknown>).__v;
  }
  return plain as T;
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || 'product';
}

/** A product `slug` must be unique across the whole catalog (it's the real business key every route looks products up by). Appends -2, -3, ... on collision. */
async function generateUniqueProductSlug(name: string): Promise<string> {
  const base = slugify(name);
  const existing = await Category.aggregate<{ slug: string }>([
    { $unwind: '$products' },
    { $match: { 'products.slug': { $regex: `^${base}(-\\d+)?$` } } },
    { $project: { _id: 0, slug: '$products.slug' } },
  ]);
  const taken = new Set(existing.map((e) => e.slug));
  if (!taken.has(base)) return base;
  let n = 2;
  while (taken.has(`${base}-${n}`)) n += 1;
  return `${base}-${n}`;
}

/* ── List (search / filter / paginate) ─────────────────────────── */

export interface AdminProductListItem {
  categorySlug: string;
  categoryLabel: string;
  id: string;
  slug: string;
  name: string;
  imageUrl: string;
  price: number;
  currency: string;
  active: boolean;
}

export interface AdminProductListResult {
  products: AdminProductListItem[];
  total: number;
  page: number;
  pageSize: number;
}

export async function getAdminProducts(params: {
  search?: string;
  categorySlug?: string;
  page?: number;
  pageSize?: number;
}): Promise<AdminProductListResult> {
  await requireAdmin();
  await dbConnect();

  const page = Math.max(1, params.page ?? 1);
  const pageSize = params.pageSize ?? PAGE_SIZE_DEFAULT;
  const search = params.search?.trim();

  const matchStage: Record<string, unknown> = {};
  if (search) matchStage.name = { $regex: search, $options: 'i' };
  if (params.categorySlug) matchStage.categorySlug = params.categorySlug;

  const pipeline = [
    { $addFields: { categoryLabel: { $arrayElemAt: ['$breadcrumb.label', -1] } } },
    { $unwind: '$products' },
    {
      $project: {
        _id: 0,
        categorySlug: '$slug',
        categoryLabel: { $ifNull: ['$categoryLabel', '$slug'] },
        id: '$products.id',
        slug: '$products.slug',
        name: '$products.name',
        imageUrl: '$products.imageUrl',
        price: '$products.price',
        currency: '$products.currency',
        active: { $ne: ['$products.active', false] },
      },
    },
    ...(Object.keys(matchStage).length ? [{ $match: matchStage }] : []),
    { $sort: { name: 1 as const } },
    {
      $facet: {
        data: [{ $skip: (page - 1) * pageSize }, { $limit: pageSize }],
        totalCount: [{ $count: 'count' }],
      },
    },
  ];

  const [result] = await Category.aggregate<{
    data: AdminProductListItem[];
    totalCount: { count: number }[];
  }>(pipeline);

  return {
    products: result?.data ?? [],
    total: result?.totalCount[0]?.count ?? 0,
    page,
    pageSize,
  };
}

export interface AdminCategoryOption {
  slug: string;
  label: string;
}

/** For the category filter dropdown and the Add/Edit product form's category picker. */
export async function getAdminCategoryOptions(): Promise<AdminCategoryOption[]> {
  await requireAdmin();
  await dbConnect();

  const docs = await Category.find({}).select('slug breadcrumb').lean();
  return docs
    .map((doc) => ({
      slug: doc.slug,
      label: doc.breadcrumb?.[doc.breadcrumb.length - 1]?.label ?? doc.slug,
    }))
    .sort((a, b) => a.label.localeCompare(b.label));
}

/* ── Single product (edit form) ────────────────────────────────── */

export interface AdminProductDetail {
  categorySlug: string;
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  price: number;
  originalPrice: number | null;
  inStock: boolean;
  active: boolean;
}

export async function getAdminProduct(categorySlug: string, productId: string): Promise<AdminProductDetail | null> {
  await requireAdmin();
  await dbConnect();

  const doc = await Category.findOne(
    { slug: categorySlug, 'products.id': productId },
    { 'products.$': 1 },
  ).lean();

  const product = doc?.products?.[0];
  if (!product) return null;

  const plain = toPlain<AdminProductDetail>(product);
  return {
    categorySlug,
    id: plain.id,
    slug: plain.slug,
    name: plain.name,
    subtitle: plain.subtitle ?? '',
    description: plain.description ?? '',
    imageUrl: plain.imageUrl,
    imageAlt: plain.imageAlt ?? '',
    price: plain.price,
    originalPrice: plain.originalPrice ?? null,
    inStock: plain.inStock,
    active: plain.active !== false,
  };
}

/* ── Mutations ──────────────────────────────────────────────────── */

export interface ProductFormInput {
  categorySlug: string;
  name: string;
  subtitle?: string;
  description?: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  imageAlt?: string;
  inStock: boolean;
  active: boolean;
}

function validateProductInput(input: ProductFormInput): string | null {
  if (!input.categorySlug) return 'Please choose a category.';
  if (!input.name.trim()) return 'Product name is required.';
  if (!input.imageUrl) return 'Please upload a product image.';
  if (!Number.isFinite(input.price) || input.price <= 0) return 'Enter a valid price.';
  if (input.originalPrice != null && input.originalPrice <= input.price) {
    return 'Original price must be higher than the current price.';
  }
  return null;
}

export async function addProduct(input: ProductFormInput): Promise<Result<{ categorySlug: string; id: string }>> {
  const session = await requireAdmin();

  const validationError = validateProductInput(input);
  if (validationError) return { success: false, error: validationError };

  await dbConnect();
  const category = await Category.findOne({ slug: input.categorySlug }).select('_id');
  if (!category) return { success: false, error: 'That category no longer exists.' };

  const slug = await generateUniqueProductSlug(input.name);

  const newProduct = {
    id: slug,
    slug,
    name: input.name.trim(),
    subtitle: input.subtitle?.trim() || undefined,
    description: input.description?.trim() || undefined,
    imageUrl: input.imageUrl,
    imageAlt: input.imageAlt?.trim() || input.name.trim(),
    price: input.price,
    originalPrice: input.originalPrice ?? undefined,
    currency: 'INR',
    rating: 0,
    reviewCount: 0,
    badge: null,
    inStock: input.inStock,
    attributes: {},
    active: input.active,
    // $push below bypasses Mongoose's schema defaults, so these are set
    // explicitly — the homepage "Trending Products" carousel sorts on
    // createdAt and needs every new product to get a real creation time,
    // not a missing field.
    soldCount: 0,
    createdAt: new Date(),
  };

  await Category.updateOne({ slug: input.categorySlug }, { $push: { products: newProduct } });
  await logActivity(session.userId, 'product_added', input.name.trim());

  return { success: true, data: { categorySlug: input.categorySlug, id: slug } };
}

export async function updateProduct(
  originalCategorySlug: string,
  productId: string,
  input: ProductFormInput,
): Promise<Result<void>> {
  const session = await requireAdmin();

  const validationError = validateProductInput(input);
  if (validationError) return { success: false, error: validationError };

  await dbConnect();

  // Category was changed in the form — this is a re-parent across two
  // embedded arrays, not a simple field update: pull from the old
  // category, push the updated product under the new one.
  if (input.categorySlug !== originalCategorySlug) {
    const oldCategory = await Category.findOne(
      { slug: originalCategorySlug, 'products.id': productId },
      { 'products.$': 1 },
    ).lean();
    const existing = oldCategory?.products?.[0];
    if (!existing) return { success: false, error: 'Product not found.' };

    const newCategory = await Category.findOne({ slug: input.categorySlug }).select('_id');
    if (!newCategory) return { success: false, error: 'That category no longer exists.' };

    const updatedProduct = {
      ...existing,
      name: input.name.trim(),
      subtitle: input.subtitle?.trim() || undefined,
      description: input.description?.trim() || undefined,
      imageUrl: input.imageUrl,
      imageAlt: input.imageAlt?.trim() || input.name.trim(),
      price: input.price,
      originalPrice: input.originalPrice ?? undefined,
      inStock: input.inStock,
      active: input.active,
    };

    await Category.updateOne({ slug: originalCategorySlug }, { $pull: { products: { id: productId } } });
    await Category.updateOne({ slug: input.categorySlug }, { $push: { products: updatedProduct } });
    await logActivity(session.userId, 'product_edited', input.name.trim());
    return { success: true, data: undefined };
  }

  const result = await Category.updateOne(
    { slug: originalCategorySlug, 'products.id': productId },
    {
      $set: {
        'products.$.name': input.name.trim(),
        'products.$.subtitle': input.subtitle?.trim() || undefined,
        'products.$.description': input.description?.trim() || undefined,
        'products.$.imageUrl': input.imageUrl,
        'products.$.imageAlt': input.imageAlt?.trim() || input.name.trim(),
        'products.$.price': input.price,
        'products.$.originalPrice': input.originalPrice ?? undefined,
        'products.$.inStock': input.inStock,
        'products.$.active': input.active,
      },
    },
  );

  if (result.matchedCount === 0) return { success: false, error: 'Product not found.' };
  await logActivity(session.userId, 'product_edited', input.name.trim());
  return { success: true, data: undefined };
}

export async function deleteProduct(categorySlug: string, productId: string): Promise<Result<void>> {
  const session = await requireAdmin();
  await dbConnect();

  const existing = await Category.findOne(
    { slug: categorySlug, 'products.id': productId },
    { 'products.$': 1 },
  ).lean();
  const existingProduct = existing?.products?.[0] as { name?: string } | undefined;
  const productName = existingProduct?.name ?? productId;

  const result = await Category.updateOne(
    { slug: categorySlug },
    { $pull: { products: { id: productId } } },
  );

  if (result.matchedCount === 0) return { success: false, error: 'Category not found.' };
  await logActivity(session.userId, 'product_deleted', productName);
  return { success: true, data: undefined };
}

export async function toggleProductActive(
  categorySlug: string,
  productId: string,
  active: boolean,
): Promise<Result<void>> {
  await requireAdmin();
  await dbConnect();

  const result = await Category.updateOne(
    { slug: categorySlug, 'products.id': productId },
    { $set: { 'products.$.active': active } },
  );

  if (result.matchedCount === 0) return { success: false, error: 'Product not found.' };
  return { success: true, data: undefined };
}
