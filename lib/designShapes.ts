/* ─────────────────────────────────────────────────────────────
   Printora – Graphics library
   A small set of original, generic-geometry shapes (mathematically
   derived, not traced from any third-party asset) available from
   the design editor's "Graphics" tool. Each path is defined on a
   0–100 viewBox so it can be rendered both as an SVG <path> (for
   on-screen editing) and via Path2D on a canvas (for export).
   ───────────────────────────────────────────────────────────── */

export interface DesignShape {
  id: string;
  label: string;
  /** SVG path data on a 0–100 viewBox. */
  path: string;
}

export const DESIGN_SHAPES: DesignShape[] = [
  { id: 'circle', label: 'Circle', path: 'M50,5 A45,45 0 1,1 49.9,5 Z' },
  { id: 'square', label: 'Square', path: 'M10,10 L90,10 L90,90 L10,90 Z' },
  { id: 'triangle', label: 'Triangle', path: 'M50,10 L90,90 L10,90 Z' },
  { id: 'diamond', label: 'Diamond', path: 'M50,5 L95,50 L50,95 L5,50 Z' },
  { id: 'hexagon', label: 'Hexagon', path: 'M95,50 L72.5,88.97 L27.5,88.97 L5,50 L27.5,11.03 L72.5,11.03 Z' },
  {
    id: 'star',
    label: 'Star',
    path: 'M50,5 L60.58,35.44 L92.80,36.09 L67.12,55.56 L76.45,86.41 L50,68 L23.55,86.41 L32.88,55.56 L7.20,36.09 L39.42,35.44 Z',
  },
  {
    id: 'heart',
    label: 'Heart',
    path: 'M50,88 C20,65 5,45 5,28 C5,12 18,2 32,2 C42,2 50,10 50,20 C50,10 58,2 68,2 C82,2 95,12 95,28 C95,45 80,65 50,88 Z',
  },
  { id: 'ribbon', label: 'Banner', path: 'M10,20 L90,20 L90,80 L50,65 L10,80 Z' },
];

export function getDesignShape(shapeId: string): DesignShape | undefined {
  return DESIGN_SHAPES.find((s) => s.id === shapeId);
}
