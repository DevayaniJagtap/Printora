'use client';

import { FileText, X } from 'lucide-react';
import type { UploadedDesignFile } from '@/hooks/useDesignUpload';

export default function DesignFilePreview({
  file,
  onRemove,
}: {
  file: UploadedDesignFile;
  onRemove: () => void;
}) {
  const isImage = file.previewUrl.startsWith('data:image');

  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-2.5">
      {isImage ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img src={file.previewUrl} alt={file.name} className="h-10 w-10 flex-none rounded-lg object-cover" />
      ) : (
        <span className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-white text-slate-400">
          <FileText className="h-5 w-5" />
        </span>
      )}
      <p className="min-w-0 flex-1 truncate text-[13px] font-medium text-slate-700">{file.name}</p>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove uploaded design ${file.name}`}
        className="flex-none rounded p-1 text-slate-400 transition hover:bg-white hover:text-rose-500"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
