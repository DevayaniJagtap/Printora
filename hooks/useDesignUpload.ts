'use client';

import { useRef, useState, type ChangeEvent } from 'react';

export interface UploadedDesignFile {
  name: string;
  previewUrl: string;
}

/** PNG, JPG/JPEG, SVG, and PDF — the file types every "Upload Design" control accepts. */
export const DESIGN_FILE_ACCEPT = '.png,.jpg,.jpeg,.svg,.pdf,image/png,image/jpeg,image/svg+xml,application/pdf';

/**
 * Shared logic behind every "Upload Design" button in the app: opens the
 * system file picker, reads the selected file into a preview-ready data
 * URL, and hands back everything needed to wire an existing button's
 * onClick without changing that button's markup or styling.
 */
export function useDesignUpload() {
  const [file, setFile] = useState<UploadedDesignFile | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  function openPicker() {
    inputRef.current?.click();
  }

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0];
    if (!selected) return;
    const reader = new FileReader();
    reader.onload = () => setFile({ name: selected.name, previewUrl: reader.result as string });
    reader.readAsDataURL(selected);
  }

  function removeFile() {
    setFile(null);
    if (inputRef.current) inputRef.current.value = '';
  }

  return {
    file,
    setFile,
    openPicker,
    removeFile,
    inputProps: {
      ref: inputRef,
      type: 'file' as const,
      accept: DESIGN_FILE_ACCEPT,
      className: 'hidden',
      onChange: handleChange,
    },
  };
}
