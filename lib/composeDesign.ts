/* ─────────────────────────────────────────────────────────────
   Printora – Design compositor
   Flattens the editor's layer stack into a single print-ready PNG
   (cropped to the safe area). Deliberately does NOT draw the
   product mockup photo into the export — those come from external
   CDNs and may not send permissive CORS headers, which would taint
   the canvas and make toDataURL() throw. Only same-origin data
   (uploaded images as data URLs, drawn text, drawn shapes) ever
   touches the canvas, so export can never fail on CORS grounds.
   ───────────────────────────────────────────────────────────── */

import type { DesignLayer } from '@/types/design';
import { getDesignShape } from './designShapes';
import { SAFE_AREA_INSET, SAFE_AREA_SIZE } from './designStage';

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load image layer'));
    img.src = src;
  });
}

/** Returns a data: URL of the flattened design, or null if there are no layers to export. */
export async function composeDesign(layers: DesignLayer[]): Promise<string | null> {
  if (layers.length === 0) return null;

  const canvas = document.createElement('canvas');
  canvas.width = SAFE_AREA_SIZE;
  canvas.height = SAFE_AREA_SIZE;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  for (const layer of layers) {
    // Layer coordinates are stage-space; shift into safe-area-local space.
    const x = layer.x - SAFE_AREA_INSET;
    const y = layer.y - SAFE_AREA_INSET;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((layer.rotation * Math.PI) / 180);

    if (layer.type === 'image') {
      try {
        const img = await loadImage(layer.src);
        ctx.drawImage(img, -layer.width / 2, -layer.height / 2, layer.width, layer.height);
      } catch {
        // Skip a layer that failed to (re)load rather than aborting the whole export.
      }
    } else if (layer.type === 'text') {
      ctx.fillStyle = layer.color;
      ctx.font = `${layer.fontWeight} ${Math.max(10, layer.height * 0.6)}px ${layer.fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(layer.text, 0, 0);
    } else if (layer.type === 'shape') {
      const shape = getDesignShape(layer.shapeId);
      if (shape) {
        ctx.translate(-layer.width / 2, -layer.height / 2);
        ctx.scale(layer.width / 100, layer.height / 100);
        ctx.fillStyle = layer.color;
        ctx.fill(new Path2D(shape.path));
      }
    }

    ctx.restore();
  }

  return canvas.toDataURL('image/png');
}
