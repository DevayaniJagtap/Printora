'use client';

import { useRef, type RefObject } from 'react';
import { RotateCw, Trash2 } from 'lucide-react';
import type { DesignLayer } from '@/types/design';
import { getDesignShape } from '@/lib/designShapes';
import { STAGE_SIZE } from '@/lib/designStage';

const MIN_SIZE = 24;

interface Props {
  layer: DesignLayer;
  isSelected: boolean;
  /** The unscaled (STAGE_SIZE × STAGE_SIZE) stage element — used to convert pointer screen coords into stage-space coords regardless of the current zoom. */
  stageRef: RefObject<HTMLDivElement | null>;
  onSelect: () => void;
  onChange: (patch: Partial<DesignLayer>) => void;
  onRemove: () => void;
}

function toStageCoords(clientX: number, clientY: number, stageRef: RefObject<HTMLDivElement | null>) {
  const rect = stageRef.current?.getBoundingClientRect();
  if (!rect) return { x: 0, y: 0 };
  return {
    x: ((clientX - rect.left) / rect.width) * STAGE_SIZE,
    y: ((clientY - rect.top) / rect.height) * STAGE_SIZE,
  };
}

export default function DesignLayerView({ layer, isSelected, stageRef, onSelect, onChange, onRemove }: Props) {
  const dragOrigin = useRef<{ x: number; y: number; layerX: number; layerY: number } | null>(null);
  const gestureOrigin = useRef<{ centerX: number; centerY: number; startRotation: number; startWidth: number; startHeight: number } | null>(null);

  function handleBodyPointerDown(e: React.PointerEvent) {
    e.stopPropagation();
    onSelect();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    const p = toStageCoords(e.clientX, e.clientY, stageRef);
    dragOrigin.current = { x: p.x, y: p.y, layerX: layer.x, layerY: layer.y };
  }

  function handleBodyPointerMove(e: React.PointerEvent) {
    if (!dragOrigin.current) return;
    const p = toStageCoords(e.clientX, e.clientY, stageRef);
    onChange({
      x: dragOrigin.current.layerX + (p.x - dragOrigin.current.x),
      y: dragOrigin.current.layerY + (p.y - dragOrigin.current.y),
    });
  }

  function handleBodyPointerUp(e: React.PointerEvent) {
    dragOrigin.current = null;
    (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
  }

  function handleRotatePointerDown(e: React.PointerEvent) {
    e.stopPropagation();
    onSelect();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    gestureOrigin.current = { centerX: layer.x, centerY: layer.y, startRotation: layer.rotation, startWidth: layer.width, startHeight: layer.height };
  }

  function handleRotatePointerMove(e: React.PointerEvent) {
    if (!gestureOrigin.current) return;
    const p = toStageCoords(e.clientX, e.clientY, stageRef);
    const angle = Math.atan2(p.y - gestureOrigin.current.centerY, p.x - gestureOrigin.current.centerX) * (180 / Math.PI);
    onChange({ rotation: Math.round(angle + 90) });
  }

  function handleResizePointerDown(e: React.PointerEvent) {
    e.stopPropagation();
    onSelect();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    gestureOrigin.current = { centerX: layer.x, centerY: layer.y, startRotation: layer.rotation, startWidth: layer.width, startHeight: layer.height };
  }

  function handleResizePointerMove(e: React.PointerEvent) {
    if (!gestureOrigin.current) return;
    const p = toStageCoords(e.clientX, e.clientY, stageRef);
    const dx = p.x - gestureOrigin.current.centerX;
    const dy = p.y - gestureOrigin.current.centerY;
    // Un-rotate the pointer vector into the layer's own (unrotated) coordinate
    // frame so resizing feels correct even while the layer is rotated.
    const rad = (-gestureOrigin.current.startRotation * Math.PI) / 180;
    const localX = dx * Math.cos(rad) - dy * Math.sin(rad);
    const localY = dx * Math.sin(rad) + dy * Math.cos(rad);
    const width = Math.min(STAGE_SIZE, Math.max(MIN_SIZE, Math.abs(localX) * 2));
    const height = Math.min(STAGE_SIZE, Math.max(MIN_SIZE, Math.abs(localY) * 2));
    onChange({ width, height });
  }

  function handleGesturePointerUp(e: React.PointerEvent) {
    gestureOrigin.current = null;
    (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
  }

  const style: React.CSSProperties = {
    position: 'absolute',
    left: layer.x - layer.width / 2,
    top: layer.y - layer.height / 2,
    width: layer.width,
    height: layer.height,
    transform: `rotate(${layer.rotation}deg)`,
    touchAction: 'none',
  };

  return (
    <div
      style={style}
      onPointerDown={handleBodyPointerDown}
      onPointerMove={handleBodyPointerMove}
      onPointerUp={handleBodyPointerUp}
      className={`group cursor-move ${isSelected ? 'outline outline-2 outline-offset-4 outline-[#2563EB]' : ''}`}
    >
      {layer.type === 'image' && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={layer.src} alt="" draggable={false} className="pointer-events-none h-full w-full select-none object-contain" />
      )}

      {layer.type === 'text' && (
        <div
          className="pointer-events-none flex h-full w-full select-none items-center justify-center overflow-hidden text-center leading-tight"
          style={{ color: layer.color, fontFamily: layer.fontFamily, fontWeight: layer.fontWeight, fontSize: Math.max(10, layer.height * 0.6) }}
        >
          {layer.text}
        </div>
      )}

      {layer.type === 'shape' && (
        <svg viewBox="0 0 100 100" className="pointer-events-none h-full w-full">
          <path d={getDesignShape(layer.shapeId)?.path} fill={layer.color} />
        </svg>
      )}

      {isSelected && (
        <>
          <button
            type="button"
            aria-label="Delete layer"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={onRemove}
            className="absolute -right-3.5 -top-3.5 flex h-7 w-7 items-center justify-center rounded-full bg-white text-rose-600 shadow-md ring-1 ring-slate-200 transition hover:bg-rose-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>

          <div
            onPointerDown={handleRotatePointerDown}
            onPointerMove={handleRotatePointerMove}
            onPointerUp={handleGesturePointerUp}
            className="absolute left-1/2 top-0 flex h-7 w-7 -translate-x-1/2 -translate-y-11 cursor-grab items-center justify-center rounded-full bg-white text-[#2563EB] shadow-md ring-1 ring-slate-200 active:cursor-grabbing"
          >
            <RotateCw className="h-3.5 w-3.5" />
          </div>
          <div className="absolute left-1/2 top-0 h-7 w-px -translate-x-1/2 -translate-y-7 bg-slate-300" />

          <div
            onPointerDown={handleResizePointerDown}
            onPointerMove={handleResizePointerMove}
            onPointerUp={handleGesturePointerUp}
            className="absolute -bottom-2 -right-2 h-4 w-4 cursor-nwse-resize rounded-sm border-2 border-white bg-[#2563EB] shadow-md"
          />
        </>
      )}
    </div>
  );
}
