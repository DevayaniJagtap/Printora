'use client';

import { useRef, useState, type DragEvent } from 'react';
import { Bold, ImagePlus, LayoutTemplate, Shapes, Trash2, Type, Upload } from 'lucide-react';
import { DESIGN_SHAPES } from '@/lib/designShapes';
import type { DesignLayer } from '@/types/design';

export type SidebarTool = 'upload' | 'text' | 'graphics' | 'templates';

const TOOLS: { id: SidebarTool; label: string; icon: typeof Upload }[] = [
  { id: 'upload', label: 'Upload Design', icon: Upload },
  { id: 'text', label: 'Add Text', icon: Type },
  { id: 'graphics', label: 'Graphics', icon: Shapes },
  { id: 'templates', label: 'Templates', icon: LayoutTemplate },
];

const TEXT_COLORS = ['#0F172A', '#FFFFFF', '#2563EB', '#DC2626', '#059669', '#D97706', '#7C3AED'];

export interface DesignTemplate {
  id: string;
  label: string;
}

export const DESIGN_TEMPLATES: DesignTemplate[] = [
  { id: 'name-tagline', label: 'Name & Tagline' },
  { id: 'badge', label: 'Star Badge' },
  { id: 'banner', label: 'Banner & Text' },
];

interface Props {
  activeTool: SidebarTool;
  onToolChange: (tool: SidebarTool) => void;
  onAddImageFile: (file: File) => void;
  onAddText: (text: string) => void;
  onAddShape: (shapeId: string) => void;
  onApplyTemplate: (templateId: string) => void;
  selectedLayer: DesignLayer | undefined;
  onUpdateSelected: (patch: Partial<DesignLayer>) => void;
  onRemoveSelected: () => void;
}

export default function DesignSidebar({
  activeTool,
  onToolChange,
  onAddImageFile,
  onAddText,
  onAddShape,
  onApplyTemplate,
  selectedLayer,
  onUpdateSelected,
  onRemoveSelected,
}: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [textDraft, setTextDraft] = useState('');
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  function handleFiles(files: FileList | null) {
    const file = files?.[0];
    if (file) onAddImageFile(file);
  }

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDraggingOver(false);
    handleFiles(e.dataTransfer.files);
  }

  return (
    <aside className="flex h-full w-[300px] flex-none flex-col border-r border-slate-800 bg-slate-900">
      {/* Tool tabs */}
      <div className="grid grid-cols-4 gap-1 border-b border-slate-800 p-2">
        {TOOLS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => onToolChange(id)}
            title={label}
            className={`flex flex-col items-center gap-1 rounded-xl px-1.5 py-2.5 text-[10.5px] font-semibold transition ${
              activeTool === id ? 'bg-[#2563EB] text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Icon className="h-4.5 w-4.5" />
            <span className="text-center leading-tight">{label}</span>
          </button>
        ))}
      </div>

      {/* Tool body */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTool === 'upload' && (
          <div>
            <div
              onDragOver={(e) => { e.preventDefault(); setIsDraggingOver(true); }}
              onDragLeave={() => setIsDraggingOver(false)}
              onDrop={handleDrop}
              className={`flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-4 py-10 text-center transition ${
                isDraggingOver ? 'border-[#2563EB] bg-[#2563EB]/10' : 'border-slate-700 bg-slate-800/50'
              }`}
            >
              <ImagePlus className="h-7 w-7 text-slate-400" />
              <p className="text-[13px] font-medium text-slate-300">Drag &amp; drop an image here</p>
              <p className="text-[11.5px] text-slate-500">PNG, JPG or SVG</p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-2 rounded-xl bg-[#2563EB] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-blue-700"
              >
                Browse Files
              </button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".png,.jpg,.jpeg,.svg,image/png,image/jpeg,image/svg+xml"
              className="hidden"
              onChange={(e) => handleFiles(e.target.files)}
            />
          </div>
        )}

        {activeTool === 'text' && (
          <div className="flex flex-col gap-3">
            <label className="text-[12px] font-semibold uppercase tracking-wide text-slate-400">Text content</label>
            <textarea
              value={textDraft}
              onChange={(e) => setTextDraft(e.target.value)}
              placeholder="Enter your text…"
              rows={3}
              className="rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2.5 text-[14px] text-white outline-none focus:border-[#2563EB]"
            />
            <button
              type="button"
              onClick={() => { onAddText(textDraft.trim() || 'Your Text'); setTextDraft(''); }}
              className="rounded-xl bg-[#2563EB] py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-blue-700"
            >
              Add to Design
            </button>
          </div>
        )}

        {activeTool === 'graphics' && (
          <div className="grid grid-cols-3 gap-2.5">
            {DESIGN_SHAPES.map((shape) => (
              <button
                key={shape.id}
                type="button"
                onClick={() => onAddShape(shape.id)}
                title={shape.label}
                className="flex aspect-square items-center justify-center rounded-xl border border-slate-700 bg-slate-800 p-3 transition hover:border-[#2563EB] hover:bg-slate-800/70"
              >
                <svg viewBox="0 0 100 100" className="h-full w-full">
                  <path d={shape.path} fill="#93C5FD" />
                </svg>
              </button>
            ))}
          </div>
        )}

        {activeTool === 'templates' && (
          <div className="flex flex-col gap-2.5">
            {DESIGN_TEMPLATES.map((template) => (
              <button
                key={template.id}
                type="button"
                onClick={() => onApplyTemplate(template.id)}
                className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-800 px-4 py-3.5 text-left transition hover:border-[#2563EB]"
              >
                <LayoutTemplate className="h-4.5 w-4.5 flex-none text-blue-300" />
                <span className="text-[13.5px] font-semibold text-white">{template.label}</span>
              </button>
            ))}
            <p className="mt-1 text-[11.5px] leading-5 text-slate-500">
              Applying a template replaces your current design elements.
            </p>
          </div>
        )}
      </div>

      {/* Selected layer properties */}
      {selectedLayer && (
        <div className="border-t border-slate-800 p-4">
          <div className="mb-2.5 flex items-center justify-between">
            <p className="text-[12px] font-semibold uppercase tracking-wide text-slate-400">Selected Element</p>
            <button type="button" onClick={onRemoveSelected} aria-label="Delete selected element" className="rounded p-1 text-slate-400 hover:text-rose-400">
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>

          {selectedLayer.type === 'text' && (
            <div className="flex flex-col gap-3">
              <textarea
                value={selectedLayer.text}
                onChange={(e) => onUpdateSelected({ text: e.target.value })}
                rows={2}
                className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-[13px] text-white outline-none focus:border-[#2563EB]"
              />
              <div className="flex flex-wrap gap-1.5">
                {TEXT_COLORS.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => onUpdateSelected({ color })}
                    aria-label={`Text colour ${color}`}
                    style={{ backgroundColor: color }}
                    className={`h-6 w-6 rounded-full border-2 transition ${selectedLayer.color === color ? 'border-[#2563EB]' : 'border-slate-600'}`}
                  />
                ))}
                <button
                  type="button"
                  onClick={() => onUpdateSelected({ fontWeight: selectedLayer.fontWeight === 'bold' ? 'normal' : 'bold' })}
                  aria-label="Toggle bold"
                  className={`flex h-6 w-6 items-center justify-center rounded-full border-2 transition ${
                    selectedLayer.fontWeight === 'bold' ? 'border-[#2563EB] bg-[#2563EB] text-white' : 'border-slate-600 text-slate-300'
                  }`}
                >
                  <Bold className="h-3 w-3" />
                </button>
              </div>
            </div>
          )}

          {selectedLayer.type === 'shape' && (
            <div className="flex flex-wrap gap-1.5">
              {TEXT_COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => onUpdateSelected({ color })}
                  aria-label={`Shape colour ${color}`}
                  style={{ backgroundColor: color }}
                  className={`h-6 w-6 rounded-full border-2 transition ${selectedLayer.color === color ? 'border-[#2563EB]' : 'border-slate-600'}`}
                />
              ))}
            </div>
          )}

          {selectedLayer.type === 'image' && (
            <p className="text-[12.5px] leading-5 text-slate-400">
              Drag to move, use the corner handle to resize, and the top handle to rotate.
            </p>
          )}
        </div>
      )}
    </aside>
  );
}
