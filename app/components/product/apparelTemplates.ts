export type SizeKey = 'S' | 'M' | 'L' | 'XL' | '2XL';

export type TemplateEntry = {
  printArea: string;
  printWidth: number;   // inches
  printHeight: number;  // inches
  pdf: string;
  svg: string;
  ai: string;
};

export const apparelTemplates: Record<SizeKey, TemplateEntry> = {
  S: {
    printArea: '10 × 12 in',
    printWidth: 10,
    printHeight: 12,
    pdf: '#template-S-pdf',
    svg: '#template-S-svg',
    ai: '#template-S-ai',
  },
  M: {
    printArea: '11 × 13 in',
    printWidth: 11,
    printHeight: 13,
    pdf: '#template-M-pdf',
    svg: '#template-M-svg',
    ai: '#template-M-ai',
  },
  L: {
    printArea: '12 × 14 in',
    printWidth: 12,
    printHeight: 14,
    pdf: '#template-L-pdf',
    svg: '#template-L-svg',
    ai: '#template-L-ai',
  },
  XL: {
    printArea: '13 × 15 in',
    printWidth: 13,
    printHeight: 15,
    pdf: '#template-XL-pdf',
    svg: '#template-XL-svg',
    ai: '#template-XL-ai',
  },
  '2XL': {
    printArea: '14 × 16 in',
    printWidth: 14,
    printHeight: 16,
    pdf: '#template-2XL-pdf',
    svg: '#template-2XL-svg',
    ai: '#template-2XL-ai',
  },
};

export const designSpecs = {
  resolution: '300 DPI',
  acceptedFormats: ['PNG', 'JPG', 'SVG', 'PDF', 'AI'],
  maxFileSize: '50 MB',
} as const;
