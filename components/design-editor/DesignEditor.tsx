'use client';

import { useRef, useState, type DragEvent } from 'react';
import NextImage from 'next/image';
import { Check, Loader2, Minus, Plus, X } from 'lucide-react';
import { useDesignEditor } from '@/hooks/useDesignEditor';
import { composeDesign } from '@/lib/composeDesign';
import { STAGE_SIZE, SAFE_AREA_INSET, SAFE_AREA_SIZE } from '@/lib/designStage';
import DesignLayerView from './DesignLayerView';
import DesignSidebar, { type SidebarTool } from './DesignSidebar';

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 1.5;
const ZOOM_STEP = 0.1;

function readImageFile(file: File): Promise<{ src: string; width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.onload = () => {
      const src = reader.result as string;
      const img = new Image();
      img.onload = () => resolve({ src, width: img.naturalWidth, height: img.naturalHeight });
      img.onerror = () => resolve({ src, width: 0, height: 0 });
      img.src = src;
    };
    reader.readAsDataURL(file);
  });
}

interface DesignEditorProps {
  productName: string;
  productImageUrl: string;
  /** Read-only context chip, e.g. "Navy · 50 units" — the editor never touches this state. */
  selectionSummary?: string;
  onClose: () => void;
  onSave: (result: { name: string; previewUrl: string }) => void;
}

export default function DesignEditor({ productName, productImageUrl, selectionSummary, onClose, onSave }: DesignEditorProps) {
  const editor = useDesignEditor();
  const { layers, selectedId, setSelectedId, addImageLayer, addTextLayer, addShapeLayer, updateLayer, removeLayer, clearAll } = editor;

  const [activeTool, setActiveTool] = useState<SidebarTool>('upload');
  const [zoom, setZoom] = useState(1);
  const [isSaving, setIsSaving] = useState(false);
  const [isDraggingOverStage, setIsDraggingOverStage] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const selectedLayer = layers.find((l) => l.id === selectedId);

  async function handleAddImageFile(file: File) {
    const { src, width, height } = await readImageFile(file);
    addImageLayer(src, width, height);
  }

  function handleStageDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDraggingOverStage(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) handleAddImageFile(file);
  }

  function handleApplyTemplate(templateId: string) {
    clearAll();
    const center = STAGE_SIZE / 2;
    if (templateId === 'name-tagline') {
      addTextLayer('Your Name', { x: center, y: center - 40, width: 320, height: 56, fontWeight: 'bold' });
      addTextLayer('Your Tagline', { x: center, y: center + 30, width: 320, height: 34, fontWeight: 'normal' });
    } else if (templateId === 'badge') {
      addShapeLayer('star', { x: center, y: center - 30, width: 160, height: 160, color: '#D97706' });
      addTextLayer('BEST SELLER', { x: center, y: center + 90, width: 260, height: 32 });
    } else if (templateId === 'banner') {
      addShapeLayer('ribbon', { x: center, y: center, width: 280, height: 120, color: '#2563EB' });
      addTextLayer('Your Text Here', { x: center, y: center - 5, width: 220, height: 36, color: '#FFFFFF' });
    }
  }

  async function handleSave() {
    if (layers.length === 0) return;
    setIsSaving(true);
    try {
      const dataUrl = await composeDesign(layers);
      if (dataUrl) {
        onSave({ name: 'custom-design.png', previewUrl: dataUrl });
      }
      onClose();
    } finally {
      setIsSaving(false);
    }
  }

  const safeAreaStyle: React.CSSProperties = {
    position: 'absolute',
    left: SAFE_AREA_INSET,
    top: SAFE_AREA_INSET,
    width: SAFE_AREA_SIZE,
    height: SAFE_AREA_SIZE,
  };

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-slate-950">
      {/* Top bar */}
      <header className="flex flex-none items-center justify-between border-b border-slate-800 bg-slate-900 px-5 py-3">
        <div className="flex items-center gap-3">
          <NextImage src="/logo/printora-icon-white.png" alt="" width={512} height={512} className="h-8 w-8 object-contain" />
          <div>
            <p className="text-[14px] font-bold leading-tight text-white">Printora Design Studio</p>
            <p className="text-[12px] leading-tight text-slate-400">{productName}</p>
          </div>
          {selectionSummary && (
            <span className="ml-2 hidden rounded-full bg-slate-800 px-3 py-1 text-[12px] font-medium text-slate-300 sm:inline">
              {selectionSummary}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-1.5 rounded-xl border border-slate-700 px-4 py-2 text-[13.5px] font-semibold text-slate-300 transition hover:border-slate-500 hover:text-white"
          >
            <X className="h-4 w-4" />
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={layers.length === 0 || isSaving}
            className="flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-5 py-2 text-[13.5px] font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
            Save Design
          </button>
        </div>
      </header>

      {/* Body */}
      <div className="flex min-h-0 flex-1">
        <DesignSidebar
          activeTool={activeTool}
          onToolChange={setActiveTool}
          onAddImageFile={handleAddImageFile}
          onAddText={addTextLayer}
          onAddShape={addShapeLayer}
          onApplyTemplate={handleApplyTemplate}
          selectedLayer={selectedLayer}
          onUpdateSelected={(patch) => selectedId && updateLayer(selectedId, patch)}
          onRemoveSelected={() => selectedId && removeLayer(selectedId)}
        />

        {/* Stage area */}
        <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[radial-gradient(circle,_#1e293b_1px,_transparent_1px)] [background-size:22px_22px]">
          <div style={{ transform: `scale(${zoom})` }} className="transition-transform">
            <div
              ref={stageRef}
              onClick={() => setSelectedId(null)}
              onDragOver={(e) => { e.preventDefault(); setIsDraggingOverStage(true); }}
              onDragLeave={() => setIsDraggingOverStage(false)}
              onDrop={handleStageDrop}
              style={{ width: STAGE_SIZE, height: STAGE_SIZE }}
              className={`relative overflow-hidden rounded-2xl bg-white shadow-[0_20px_60px_rgba(0,0,0,0.5)] ${isDraggingOverStage ? 'ring-4 ring-[#2563EB]' : ''}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={productImageUrl}
                alt={productName}
                className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain"
                draggable={false}
              />

              {/* Safe area */}
              <div style={safeAreaStyle} className="pointer-events-none rounded-lg border-2 border-dashed border-[#2563EB]/50" />

              {layers.map((layer) => (
                <DesignLayerView
                  key={layer.id}
                  layer={layer}
                  isSelected={layer.id === selectedId}
                  stageRef={stageRef}
                  onSelect={() => setSelectedId(layer.id)}
                  onChange={(patch) => updateLayer(layer.id, patch)}
                  onRemove={() => removeLayer(layer.id)}
                />
              ))}

              {isDraggingOverStage && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#2563EB]/10">
                  <p className="rounded-full bg-[#2563EB] px-4 py-2 text-[13px] font-semibold text-white">Drop image to add</p>
                </div>
              )}
            </div>
          </div>

          {/* Zoom controls */}
          <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full bg-slate-900/90 px-4 py-2 shadow-lg ring-1 ring-slate-800">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(MIN_ZOOM, +(z - ZOOM_STEP).toFixed(2)))}
              aria-label="Zoom out"
              className="flex h-7 w-7 items-center justify-center rounded-full text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-11 text-center text-[12.5px] font-semibold text-slate-200">{Math.round(zoom * 100)}%</span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(MAX_ZOOM, +(z + ZOOM_STEP).toFixed(2)))}
              aria-label="Zoom in"
              className="flex h-7 w-7 items-center justify-center rounded-full text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
