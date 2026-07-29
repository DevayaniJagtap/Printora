'use client';

import { useCallback, useState } from 'react';
import type { DesignLayer, ImageDesignLayer, ShapeDesignLayer, TextDesignLayer } from '@/types/design';
import { STAGE_SIZE, generateLayerId } from '@/lib/designStage';

/** Layer stack + selection state for the full-screen design editor. */
export function useDesignEditor() {
  const [layers, setLayers] = useState<DesignLayer[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const addImageLayer = useCallback((src: string, naturalWidth: number, naturalHeight: number, overrides?: Partial<ImageDesignLayer>) => {
    const maxSize = STAGE_SIZE * 0.4;
    const scale = Math.min(1, maxSize / Math.max(naturalWidth || maxSize, naturalHeight || maxSize));
    const width = (naturalWidth || maxSize) * scale;
    const height = (naturalHeight || maxSize) * scale;
    const layer: ImageDesignLayer = {
      id: generateLayerId(),
      type: 'image',
      src,
      x: STAGE_SIZE / 2,
      y: STAGE_SIZE / 2,
      width,
      height,
      rotation: 0,
      ...overrides,
    };
    setLayers((prev) => [...prev, layer]);
    setSelectedId(layer.id);
    return layer.id;
  }, []);

  const addTextLayer = useCallback((text = 'Your Text', overrides?: Partial<TextDesignLayer>) => {
    const layer: TextDesignLayer = {
      id: generateLayerId(),
      type: 'text',
      text,
      x: STAGE_SIZE / 2,
      y: STAGE_SIZE / 2,
      width: 240,
      height: 44,
      rotation: 0,
      color: '#0F172A',
      fontFamily: 'system-ui, sans-serif',
      fontWeight: 'bold',
      ...overrides,
    };
    setLayers((prev) => [...prev, layer]);
    setSelectedId(layer.id);
    return layer.id;
  }, []);

  const addShapeLayer = useCallback((shapeId: string, colorOrOverrides?: string | Partial<ShapeDesignLayer>) => {
    const overrides = typeof colorOrOverrides === 'string' ? { color: colorOrOverrides } : colorOrOverrides;
    const layer: ShapeDesignLayer = {
      id: generateLayerId(),
      type: 'shape',
      shapeId,
      color: '#2563EB',
      x: STAGE_SIZE / 2,
      y: STAGE_SIZE / 2,
      width: 110,
      height: 110,
      rotation: 0,
      ...overrides,
    };
    setLayers((prev) => [...prev, layer]);
    setSelectedId(layer.id);
    return layer.id;
  }, []);

  const updateLayer = useCallback((id: string, patch: Partial<DesignLayer>) => {
    setLayers((prev) => prev.map((l) => (l.id === id ? ({ ...l, ...patch } as DesignLayer) : l)));
  }, []);

  const removeLayer = useCallback((id: string) => {
    setLayers((prev) => prev.filter((l) => l.id !== id));
    setSelectedId((cur) => (cur === id ? null : cur));
  }, []);

  const duplicateLayer = useCallback((id: string) => {
    setLayers((prev) => {
      const original = prev.find((l) => l.id === id);
      if (!original) return prev;
      const copy: DesignLayer = { ...original, id: generateLayerId(), x: original.x + 24, y: original.y + 24 };
      return [...prev, copy];
    });
  }, []);

  const bringForward = useCallback((id: string) => {
    setLayers((prev) => {
      const idx = prev.findIndex((l) => l.id === id);
      if (idx === -1 || idx === prev.length - 1) return prev;
      const next = [...prev];
      [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
      return next;
    });
  }, []);

  const sendBackward = useCallback((id: string) => {
    setLayers((prev) => {
      const idx = prev.findIndex((l) => l.id === id);
      if (idx <= 0) return prev;
      const next = [...prev];
      [next[idx], next[idx - 1]] = [next[idx - 1], next[idx]];
      return next;
    });
  }, []);

  const clearAll = useCallback(() => {
    setLayers([]);
    setSelectedId(null);
  }, []);

  return {
    layers,
    selectedId,
    setSelectedId,
    addImageLayer,
    addTextLayer,
    addShapeLayer,
    updateLayer,
    removeLayer,
    duplicateLayer,
    bringForward,
    sendBackward,
    clearAll,
  };
}
