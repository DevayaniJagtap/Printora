'use client';

import { useRef, useState, type ChangeEvent } from 'react';
import type { Result } from '@/types/result';

const ACCEPT = 'image/png,image/jpeg,image/webp,image/gif,image/svg+xml';
const ALLOWED_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/svg+xml']);
const MAX_BYTES = 5 * 1024 * 1024; // 5MB, matches the server-side cap in actions/admin/productImages.ts

/**
 * Product image picker: preview-before-upload, client-side type/size
 * validation, and a "Remove" affordance to clear a pending pick before it's
 * saved. In edit mode (onInstantSave provided) a dedicated Save button
 * uploads and writes the image straight to the product, independent of the
 * rest of ProductForm's fields.
 */
export default function ImageUploadField({
  currentImageUrl,
  onFileSelected,
  onInstantSave,
}: {
  currentImageUrl?: string | null;
  /** Called whenever the pending pick changes — lets Add-mode's form include it in its own submit. */
  onFileSelected?: (file: { name: string; previewUrl: string } | null) => void;
  /** Edit mode only: persists the image immediately and returns the new live URL. */
  onInstantSave?: (dataUrl: string) => Promise<Result<{ imageUrl: string }>>;
}) {
  const [pending, setPending] = useState<{ name: string; previewUrl: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const previewUrl = pending?.previewUrl ?? currentImageUrl ?? null;

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setSaved(false);

    if (!ALLOWED_TYPES.has(file.type)) {
      setError('Please choose a PNG, JPEG, WEBP, GIF, or SVG image.');
      if (inputRef.current) inputRef.current.value = '';
      return;
    }
    if (file.size > MAX_BYTES) {
      setError('Image is too large — please choose a file under 5MB.');
      if (inputRef.current) inputRef.current.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const next = { name: file.name, previewUrl: reader.result as string };
      setPending(next);
      onFileSelected?.(next);
    };
    reader.readAsDataURL(file);
  }

  function handleRemove() {
    setPending(null);
    setError(null);
    setSaved(false);
    if (inputRef.current) inputRef.current.value = '';
    onFileSelected?.(null);
  }

  async function handleInstantSave() {
    if (!pending || !onInstantSave) return;
    setIsSaving(true);
    setError(null);

    const result = await onInstantSave(pending.previewUrl);

    setIsSaving(false);
    if (!result.success) {
      setError(result.error);
      return;
    }
    setPending(null);
    setSaved(true);
    if (inputRef.current) inputRef.current.value = '';
  }

  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-gray-700">Product image</label>
      {error && <p className="mb-2 text-sm text-red-600">{error}</p>}
      {saved && <p className="mb-2 text-sm text-green-600">Image saved.</p>}

      <div className="flex items-center gap-4">
        {previewUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={previewUrl} alt="Product preview" className="h-20 w-20 rounded-md border object-cover" />
        ) : (
          <div className="flex h-20 w-20 items-center justify-center rounded-md border border-dashed text-xs text-gray-400">
            No image
          </div>
        )}

        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              {previewUrl ? 'Replace image' : 'Upload image'}
            </button>
            {pending && (
              <button
                type="button"
                onClick={handleRemove}
                className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
              >
                Remove
              </button>
            )}
          </div>
          {pending && onInstantSave && (
            <button
              type="button"
              onClick={handleInstantSave}
              disabled={isSaving}
              className="self-start rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving ? 'Saving…' : 'Save Image'}
            </button>
          )}
        </div>
        <input ref={inputRef} type="file" accept={ACCEPT} className="hidden" onChange={handleChange} />
      </div>
    </div>
  );
}
