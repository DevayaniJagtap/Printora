/* ─────────────────────────────────────────────────────────────
   Printora – Design editor types
   A design is an ordered stack of layers positioned within a
   fixed logical "stage" (see lib/designStage.ts for dimensions).
   Coordinates are stage-space pixels, independent of on-screen
   zoom — zoom only affects the CSS transform used to display it.
   ───────────────────────────────────────────────────────────── */

export type DesignLayerType = 'image' | 'text' | 'shape';

interface BaseDesignLayer {
  id: string;
  type: DesignLayerType;
  /** Center position, in stage px. */
  x: number;
  y: number;
  width: number;
  height: number;
  /** Degrees. */
  rotation: number;
}

export interface ImageDesignLayer extends BaseDesignLayer {
  type: 'image';
  /** Data URL — always same-origin, safe to draw onto a canvas without tainting it. */
  src: string;
}

export interface TextDesignLayer extends BaseDesignLayer {
  type: 'text';
  text: string;
  color: string;
  fontFamily: string;
  fontWeight: 'normal' | 'bold';
}

export interface ShapeDesignLayer extends BaseDesignLayer {
  type: 'shape';
  shapeId: string;
  color: string;
}

export type DesignLayer = ImageDesignLayer | TextDesignLayer | ShapeDesignLayer;
