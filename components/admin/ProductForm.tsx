'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ImageUploadField from '@/components/admin/ImageUploadField';
import { updateProductImage } from '@/actions/admin/productImages';
import { uploadIfNeeded } from '@/lib/uploadIfNeeded';
import type { AdminCategoryOption, AdminProductDetail, ProductFormInput } from '@/actions/admin/products';
import type { Result } from '@/types/result';

export default function ProductForm({
  categories,
  initialValues,
  submitLabel,
  onSubmit,
}: {
  categories: AdminCategoryOption[];
  initialValues?: AdminProductDetail;
  submitLabel: string;
  onSubmit: (input: ProductFormInput) => Promise<Result<unknown>>;
}) {
  const router = useRouter();
  const [newImage, setNewImage] = useState<{ name: string; previewUrl: string } | null>(null);
  const [savedImageUrl, setSavedImageUrl] = useState(initialValues?.imageUrl ?? null);

  const [name, setName] = useState(initialValues?.name ?? '');
  const [subtitle, setSubtitle] = useState(initialValues?.subtitle ?? '');
  const [description, setDescription] = useState(initialValues?.description ?? '');
  const [categorySlug, setCategorySlug] = useState(initialValues?.categorySlug ?? categories[0]?.slug ?? '');
  const [price, setPrice] = useState(initialValues ? String(initialValues.price) : '');
  const [originalPrice, setOriginalPrice] = useState(
    initialValues?.originalPrice != null ? String(initialValues.originalPrice) : '',
  );
  const [inStock, setInStock] = useState(initialValues?.inStock ?? true);
  const [active, setActive] = useState(initialValues?.active ?? true);

  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const priceNumber = parseFloat(price);
    const originalPriceNumber = originalPrice.trim() ? parseFloat(originalPrice) : undefined;

    if (!name.trim()) return setError('Product name is required.');
    if (!categorySlug) return setError('Please choose a category.');
    if (!Number.isFinite(priceNumber) || priceNumber <= 0) return setError('Enter a valid price.');
    if (!newImage && !savedImageUrl) return setError('Please upload a product image.');

    setIsSubmitting(true);

    // Uploads the picked file (if any) and swaps it for its small { name,
    // previewUrl } reference — the Server Action never receives base64.
    // Already-instant-saved images (edit mode) skip this: newImage is
    // cleared as soon as ImageUploadField's own Save Image call succeeds.
    const uploadedImage = newImage ? await uploadIfNeeded(newImage) : null;
    const imageUrl = uploadedImage?.previewUrl ?? savedImageUrl;

    if (!imageUrl) {
      setIsSubmitting(false);
      return setError('Image upload failed. Please try again.');
    }

    const result = await onSubmit({
      categorySlug,
      name: name.trim(),
      subtitle: subtitle.trim() || undefined,
      description: description.trim() || undefined,
      price: priceNumber,
      originalPrice: originalPriceNumber,
      imageUrl,
      imageAlt: name.trim(),
      inStock,
      active,
    });

    setIsSubmitting(false);

    if (!result.success) {
      setError(result.error);
      return;
    }

    router.push('/admin/products');
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-5 rounded-xl bg-white p-6 shadow">
      {error && (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
      )}

      <ImageUploadField
        currentImageUrl={savedImageUrl}
        onFileSelected={setNewImage}
        onInstantSave={
          initialValues
            ? async (dataUrl) => {
                const result = await updateProductImage(initialValues.categorySlug, initialValues.id, dataUrl, name.trim() || initialValues.name);
                if (result.success) {
                  setSavedImageUrl(result.data.imageUrl);
                  setNewImage(null);
                }
                return result;
              }
            : undefined
        }
      />

      {/* Name */}
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-gray-700">Product name</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        />
      </div>

      {/* Subtitle */}
      <div>
        <label htmlFor="subtitle" className="mb-1.5 block text-sm font-medium text-gray-700">Subtitle (optional)</label>
        <input
          id="subtitle"
          type="text"
          value={subtitle}
          onChange={(e) => setSubtitle(e.target.value)}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        />
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="mb-1.5 block text-sm font-medium text-gray-700">Description (optional)</label>
        <textarea
          id="description"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full resize-none rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        />
      </div>

      {/* Category */}
      <div>
        <label htmlFor="category" className="mb-1.5 block text-sm font-medium text-gray-700">Category</label>
        <select
          id="category"
          value={categorySlug}
          onChange={(e) => setCategorySlug(e.target.value)}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        >
          {categories.map((cat) => (
            <option key={cat.slug} value={cat.slug}>
              {cat.label}
            </option>
          ))}
        </select>
      </div>

      {/* Price + Original price */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="price" className="mb-1.5 block text-sm font-medium text-gray-700">Price (₹)</label>
          <input
            id="price"
            type="number"
            min="0"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>
        <div>
          <label htmlFor="originalPrice" className="mb-1.5 block text-sm font-medium text-gray-700">
            Original price (optional)
          </label>
          <input
            id="originalPrice"
            type="number"
            min="0"
            step="0.01"
            value={originalPrice}
            onChange={(e) => setOriginalPrice(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Toggles */}
      <div className="flex items-center gap-8">
        <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-gray-700">
          <input
            type="checkbox"
            checked={inStock}
            onChange={(e) => setInStock(e.target.checked)}
            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          In stock
        </label>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-gray-700">
          <input
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          Active (visible on website)
        </label>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={() => router.push('/admin/products')}
          className="rounded-md border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  );
}
