/* ─────────────────────────────────────────────────────────────
   Printora – Template Registry
   Maps product slugs to their template type and data object.
   To add a new product:
     1. Create  app/data/products/<slug>.ts  with the correct template data type.
     2. Add an entry below.
   No new page file is needed.
   ───────────────────────────────────────────────────────────── */

import type {
  PrintingTemplateData,
  ApparelTemplateData,
  AccessoriesTemplateData,
  PromoTemplateData,
} from '@/app/components/templates/types';

import visitingCards       from './products/visiting-cards';
import customPoloTshirt    from './products/custom-polo-tshirt';

// ── Discriminated union ───────────────────────────────────────

export type ProductEntry =
  | { template: 'printing';    data: PrintingTemplateData    }
  | { template: 'apparel';     data: ApparelTemplateData     }
  | { template: 'accessories'; data: AccessoriesTemplateData }
  | { template: 'promo';       data: PromoTemplateData       };

export type TemplateType = ProductEntry['template'];

// ── Product registry ──────────────────────────────────────────

export const productRegistry: Record<string, ProductEntry> = {

  // ── Printing & Stationery ─────────────────────────────────
  'visiting-cards':           { template: 'printing',     data: visitingCards       },
  // 'letterheads':           { template: 'printing',     data: letterheads         },  // add when ready
  // 'brochures':             { template: 'printing',     data: brochures           },
  // 'flyers':                { template: 'printing',     data: flyers              },

  // ── Apparel ───────────────────────────────────────────────
  'custom-polo-tshirt':       { template: 'apparel',      data: customPoloTshirt    },
  // 'custom-dress-shirts':   { template: 'apparel',      data: customDressShirts   },
  // 'hoodies':               { template: 'apparel',      data: hoodies             },

  // ── Accessories ───────────────────────────────────────────
  // Custom Caps now lives at /clothing-bags/custom-caps via
  // UniversalCustomizer — see app/clothing-bags/[slug]/page.tsx.
  // Single Fold / Two Fold Umbrellas now live at /umbrellas-rainwear/[slug]
  // via UniversalCustomizer — see app/umbrellas-rainwear/[slug]/page.tsx.
  // 'backpacks':             { template: 'accessories',  data: backpacks           },
  // 'laptop-bags':           { template: 'accessories',  data: laptopBags          },

  // ── Promo & Gifts ─────────────────────────────────────────
  // 'mugs':                  { template: 'promo',        data: mugs                },
  // 'bottles':               { template: 'promo',        data: bottles             },
  // 'pens':                  { template: 'promo',        data: pens                },
};
