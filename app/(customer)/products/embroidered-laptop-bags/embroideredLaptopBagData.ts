/* ─────────────────────────────────────────────────────────────────
   Printora – Embroidered Laptop Bags  ·  Data File
   ─────────────────────────────────────────────────────────────────
   ARCHITECTURE — single source of truth
   ─────────────────────────────────────────────────────────────────
   ALL product-specific values live in ONE object: `productConfig`.

   Structural fields   → drive computed things automatically
     (material, brandingMethod, compartments, laptopCompatibility…)
     Change brandingMethod: 'Embroidery' → 'Screen Printing' and
     every feature chip, hero highlight, FAQ answer, delivery card
     and ordering step updates with zero code changes.

   Content fields      → admin-editable marketing copy
     (name, subtitle, description, productInfoTitle…)
     Admin rewrites these strings for each new bag product.
     Components render whatever the JSON says.

   The components contain NO product-specific words. They only
   render values passed to them from this file.
   ───────────────────────────────────────────────────────────────── */

// ── Types ─────────────────────────────────────────────────────────

export type GalleryImage   = { src: string; alt: string };
export type BreadcrumbItem = { label: string; href: string };
export type BagColor       = { name: string; label: string; value: string; key: string };
export type CarouselItem   = { id: string; title: string; price: string; imageUrl: string; subtitle?: string };
export type FAQItem        = { question: string; answer: string };
export type TemplateItem   = { id: string; name: string; imageUrl: string };
export type Review         = {
  id: string; name: string; rating: number; title: string;
  body: string; date: string; fit: 'Loose' | 'Just Right' | 'Tight';
  verified: boolean; careResponse?: string;
};

// ── ProductConfig type ────────────────────────────────────────────

export type ProductConfig = {

  // ── Identity ──────────────────────────────────────────────────
  sku:                    string;
  /** Product display name — rendered in title, breadcrumb, SEO, JSON-LD */
  name:                   string;
  /** Short tagline shown under the title in the purchase panel */
  subtitle:               string;

  // ── Pricing ───────────────────────────────────────────────────
  basePrice:              string;    // display e.g. '₹950.00'
  basePriceValue:         number;    // numeric for JSON-LD e.g. 950
  maxPrice:               string;
  maxPriceValue:          number;
  setupFee:               string;    // e.g. 'No Setup Fee'

  // ── Production & delivery ──────────────────────────────────────
  standardProductionDays: string;    // e.g. '5–7'
  expressProductionDays:  string;    // e.g. '3'
  codThreshold:           string;    // e.g. '₹5,000'

  // ── Ordering ──────────────────────────────────────────────────
  quantityOptions:        number[];  // first value = MOQ

  // ── Physical construction ──────────────────────────────────────
  material:               string;    // e.g. '600D Polyester with PU Leather Trim'
  innerLining:            string;
  laptopCompatibility:    string;    // e.g. 'Up to 15 Inch Laptops'
  laptopSleeveDimensions: string;    // e.g. '38 cm × 27 cm'
  dimensions: {
    height: string;
    width:  string;
    depth:  string;
  };
  capacity:               string;
  compartments:           string;    // e.g. 'Padded Laptop Sleeve, Front Organiser Pocket, Side Pockets'
  weight:                 string;
  strapType:              string;
  zipper:                 string;
  waterResistance:        string;

  // ── Branding ──────────────────────────────────────────────────
  brandingMethod:         string;    // e.g. 'Embroidery' — drives all branding copy automatically
  brandingZone:           string;
  embroideryZone:         string;
  stitchCount:            string;

  // ── Colours ───────────────────────────────────────────────────
  availableColors:        BagColor[];

  // ── Admin-editable content ────────────────────────────────────
  // These fields hold the marketing copy an admin writes for each
  // product. Components render whatever is stored here — no code
  // changes needed when switching to a different bag product.

  /** Heading for the Product Information section */
  productInfoTitle:       string;

  /** Short description paragraph shown in the purchase panel */
  productDescription:     string;

  /** Long-form marketing copy displayed in the Description sections */
  description: {
    heading:    string;
    paragraphs: string[];
  };

  /** Short text shown in the Country of Origin section */
  countryOfOriginDescription: string;
};

// ── productConfig — THE ONLY PLACE AN ADMIN EDITS ─────────────────
export const productConfig: ProductConfig = {

  // Identity
  sku:      'PR-BAG-ELB-01',
  name:     'Embroidered Laptop Bags',
  subtitle: 'Premium Corporate Branding with Professional Embroidery',

  // Pricing
  basePrice:      '₹950.00',
  basePriceValue: 950,
  maxPrice:       '₹2,199.00',
  maxPriceValue:  2199,
  setupFee:       'No Setup Fee',

  // Production & delivery
  standardProductionDays: '5–7',
  expressProductionDays:  '3',
  codThreshold:           '₹5,000',

  // Ordering
  quantityOptions: [8, 16, 24, 32, 40, 50, 100, 200],

  // Physical construction
  material:               '600D Polyester with PU Leather Trim',
  innerLining:            'Soft Microfibre Lining',
  laptopCompatibility:    'Up to 15 Inch Laptops',
  laptopSleeveDimensions: '38 cm × 27 cm',
  dimensions: {
    height: '45 cm',
    width:  '32 cm',
    depth:  '14.5 cm',
  },
  capacity:         '~22 L',
  compartments:     'Padded Laptop Sleeve, Front Organiser Pocket, Side Pockets',
  weight:           'Approx 700 grams',
  strapType:        'Padded Shoulder Strap + Carry Handle',
  zipper:           'Heavy-Duty YKK-Grade Zipper',
  waterResistance:  'Yes — Water-Resistant Outer Shell',

  // Branding
  brandingMethod: 'Embroidery',
  brandingZone:   'Front Panel (Standard)',
  embroideryZone: 'Max 15 cm × 8 cm',
  stitchCount:    '10,000–15,000 Stitches',

  // Colours
  availableColors: [
    { name: 'Black',     label: 'Black',     value: '#1A1A1A', key: 'black'     },
    { name: 'Grey',      label: 'Grey',      value: '#9CA3AF', key: 'grey'      },
    { name: 'Navy Blue', label: 'Navy Blue', value: '#1A2B5E', key: 'navy-blue' },
  ],

  // ── Admin-editable content ──────────────────────────────────────
  // Rewrite these strings when creating a new bag product.
  // No component code needs to change.

  productInfoTitle: 'Custom Embroidered Laptop Bags: Professional Corporate Branding',

  productDescription:
    'Custom embroidered laptop bags from Printora help your brand travel further. ' +
    'Each bag features padded device protection, multiple storage compartments and ' +
    'professional embroidery branding — perfect for employee welcome kits, ' +
    'corporate gifting and executive event giveaways.',

  description: {
    heading: 'Custom Embroidered Laptop Bags for Professional Corporate Branding',
    paragraphs: [
      'Custom embroidered laptop bags help businesses showcase their brand professionally at every touchpoint. Whether you are building employee onboarding kits, running a conference giveaway, rewarding top clients or stocking a corporate merchandise store, a branded bag delivers one of the highest ROI of any promotional product — generating thousands of brand impressions across years of daily use.',
      'Every bag in this category features padded device protection, multiple interior compartments for organised daily carry, and durable hardware throughout. The branding process permanently bonds your logo into the bag fabric — it will not fade, crack or peel through seasons of professional use. A complimentary digital branding mockup is generated before production begins, allowing you to approve placement and quality before a single unit is produced.',
      'These bags are the ideal choice for employee welcome kits, executive onboarding packages, year-end gifts, conference giveaways and client appreciation programmes. The low minimum order quantity makes this product accessible for targeted gifting lists as well as large-scale enterprise rollouts. Volume pricing tiers step down significantly at higher quantities, and optional premium gift packaging is available for presentation gifting.',
      'For businesses building a consistent brand presence across their team or client base, branded bags provide an ongoing billboard effect that no digital campaign can replicate. Every time a recipient carries the bag — to an office, a meeting, a campus or a coffee shop — your brand is visible. Printora combines this proven promotional mechanic with professional construction, reliable production timelines and the end-to-end support required by modern corporate procurement teams.',
      'Branded bags consistently rank among the highest-ROI promotional products in corporate marketing programmes. Industry research shows bags generate more impressions per rupee spent than virtually any other promotional category — an average of 6,000+ brand impressions per item over its lifetime. At Printora, we bring quality craftsmanship, professional branding and fast, reliable production together for corporate teams across India.',
    ],
  },

  countryOfOriginDescription:
    'Printora customises and fulfils all orders in India. ' +
    'Materials, hardware and accessories are sourced to consistent quality specifications. ' +
    'Branding digitisation and production are performed at our partner facilities within India.',
};

// ── Derived helpers (internal only) ──────────────────────────────
const cfg        = productConfig;
const moq        = cfg.quantityOptions[0];
const maxQty     = cfg.quantityOptions[cfg.quantityOptions.length - 1];
const colorNames = cfg.availableColors.map((c) => c.label).join(', ');

// ── Photography ───────────────────────────────────────────────────

const photos = {
  hero1:      'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  hero2:      'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  grey:       'https://images.pexels.com/photos/3769747/pexels-photo-3769747.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  navy:       'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  embroidery: 'https://images.pexels.com/photos/7679873/pexels-photo-7679873.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  interior:   'https://images.pexels.com/photos/3769747/pexels-photo-3769747.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  handle:     'https://images.pexels.com/photos/7679873/pexels-photo-7679873.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  lifestyle:  'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  backpack:   'https://images.pexels.com/photos/1546003/pexels-photo-1546003.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  messenger:  'https://images.pexels.com/photos/3769747/pexels-photo-3769747.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  travel:     'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  duffle:     'https://images.pexels.com/photos/1546003/pexels-photo-1546003.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  pen:        'https://images.pexels.com/photos/159580/macro-art-hand-ink-159580.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  diary:      'https://images.pexels.com/photos/4792509/pexels-photo-4792509.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  bottle:     'https://images.pexels.com/photos/3737587/pexels-photo-3737587.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  mug:        'https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  polo:       'https://cms.cloudinary.vpsvc.com/image/upload/c_scale,dpr_auto,f_auto,w_400/India%20LOB/NVHP/New%20Home%20Page/NEW%20-%20NVHP%20Tiles/Top%20Selling%20Bulk%20Products/IN_NVHPTiles_PoloT-Shirts_01',
};

// ── Reviews ───────────────────────────────────────────────────────
// Defined before pageData — single source of truth for rating/count.

export const reviewSummary = {
  average: 4.7,
  total:   247,
  distribution: [
    { rating: 5, count: 167 },
    { rating: 4, count: 58  },
    { rating: 3, count: 15  },
    { rating: 2, count: 5   },
    { rating: 1, count: 2   },
  ],
};

export const reviews: Review[] = [
  {
    id:       'elb-rev-01',
    name:     'Priyanka S.',
    rating:   5,
    title:    'Exceptional quality for our employee welcome kits',
    body:     'We ordered 50 bags for our Q1 onboarding batch. The branding quality is outstanding — our logo came out crisp and professional with every detail perfectly aligned. The bags feel premium and our new hires were genuinely impressed. Will absolutely reorder.',
    date:     '8 June 2026',
    fit:      'Just Right',
    verified: true,
    careResponse: 'Thank you, Priyanka! It means a lot that your team is making a great first impression. We look forward to supporting your next onboarding cycle.',
  },
  {
    id:       'elb-rev-02',
    name:     'Rahul B.',
    rating:   5,
    title:    'Best corporate gifting decision we made this year',
    body:     'Ordered 100 navy blue bags for our annual client gifting programme. The digital mockup process was smooth and the final product matched perfectly. The executive look justifies the price point. Zero complaints from recipients.',
    date:     '2 June 2026',
    fit:      'Just Right',
    verified: true,
  },
  {
    id:       'elb-rev-03',
    name:     'Meena T.',
    rating:   4,
    title:    'Great bag, branding is very professional',
    body:     'Used for a conference giveaway — 40 black bags with our company logo. The branding quality is excellent and the colour contrast is exactly what we wanted. Minor comment: delivery took 7 days instead of the estimated 5. Still very satisfied overall.',
    date:     '24 May 2026',
    fit:      'Just Right',
    verified: true,
  },
  {
    id:       'elb-rev-04',
    name:     'Suresh K.',
    rating:   4,
    title:    'Solid product for the price',
    body:     'Ordered 24 bags for our sales team. The device sleeve fits perfectly with enough room for accessories. The interior organisation is thoughtful — there are enough pockets for a full daily carry. Branding is tight and professional.',
    date:     '16 May 2026',
    fit:      'Just Right',
    verified: false,
  },
];

// ── Page data ─────────────────────────────────────────────────────
// All strings that previously contained product-specific words now
// reference productConfig fields. The shape is unchanged so every
// component import continues to work.

export const pageData = {
  hero: {
    // ✅ Name and subtitle from productConfig — admin-editable
    title:       cfg.name,
    subtitle:    cfg.subtitle,
    sku:         cfg.sku,
    // ✅ Rating / count from reviewSummary — single source of truth
    rating:      reviewSummary.average,
    reviewCount: reviewSummary.total,
    images: [
      { src: photos.hero1,      alt: `${cfg.name} – corporate hero view`                  },
      { src: photos.grey,       alt: `${cfg.name} – side profile`                         },
      { src: photos.navy,       alt: `${cfg.name} – front view`                           },
      { src: photos.embroidery, alt: `Close-up of ${cfg.brandingMethod.toLowerCase()} logo branding on bag` },
      { src: photos.interior,   alt: 'Bag interior compartments and storage organisation'  },
      { src: photos.handle,     alt: 'Bag handle and zipper detail'                        },
      { src: photos.lifestyle,  alt: `Professional using ${cfg.name.toLowerCase()} at corporate event` },
      { src: photos.hero2,      alt: `${cfg.name} packaging and presentation`              },
    ] as GalleryImage[],
  },

  pricing: {
    base:     cfg.basePrice,
    to:       cfg.maxPrice,
    unit:     '1 Unit',
    setupFee: cfg.setupFee,
    caption:  'Inclusive of all taxes. Bulk pricing available.',
  },

  delivery: {
    // ✅ Production times from productConfig
    title:          `Delivery in ${cfg.standardProductionDays} Business Days`,
    body:           `Standard production in ${cfg.standardProductionDays} business days after artwork approval. Express ${cfg.expressProductionDays}-day production available. Pan-India delivery. Cash on Delivery available.`,
    cashOnDelivery: true,
  },

  // ── Features — all product-specific terms from productConfig ────
  // Structural fields drive these automatically:
  // Change cfg.brandingMethod → features update. Change cfg.laptopCompatibility → updates.
  features: [
    // ✅ brandingMethod dynamic
    `${cfg.brandingMethod} Branding — permanent, fade-proof logo on every bag`,
    'Upload Your Logo or Artwork — accepts PDF, AI, EPS, SVG, PNG formats',
    'Professional Business Branding — ideal for corporate and promotional use',
    'Corporate Gifting Ready — suitable for employee kits, client gifts and events',
    // ✅ compartments dynamic
    `${cfg.compartments} — organised carry for daily professional use`,
    // ✅ laptopCompatibility dynamic
    `Device Protection — ${cfg.laptopCompatibility.toLowerCase()} with dedicated padded sleeve`,
    // ✅ moq and setupFee dynamic
    `Bulk Order Support — volume pricing from ${moq} units, ${cfg.setupFee.toLowerCase()}`,
    'Suitable for Employees, Students and Businesses — versatile everyday carry',
    // ✅ colorNames dynamic
    `Available in ${colorNames}`,
    // ✅ brandingMethod dynamic
    `Free digital ${cfg.brandingMethod.toLowerCase()} mockup before production begins`,
    // ✅ standardProductionDays dynamic
    `Pan-India delivery in ${cfg.standardProductionDays} business days`,
    // ✅ expressProductionDays dynamic
    `Express ${cfg.expressProductionDays}-day production available for urgent deadlines`,
  ],

  // ── Specifications — computed getters from productConfig ─────────
  get specifications() {
    return [
      { label: 'Country of Origin',    value: 'India'                                           },
      { label: 'SKU',                  value: cfg.sku                                           },
      { label: 'Material',             value: cfg.material                                      },
      { label: 'Inner Lining',         value: cfg.innerLining                                   },
      { label: 'Laptop Compatibility', value: cfg.laptopCompatibility                           },
      { label: 'Height',               value: cfg.dimensions.height                             },
      { label: 'Width',                value: cfg.dimensions.width                              },
      { label: 'Depth',                value: cfg.dimensions.depth                              },
      { label: 'Capacity',             value: cfg.capacity                                      },
      { label: 'Compartments',         value: cfg.compartments                                  },
      { label: 'Strap Type',           value: cfg.strapType                                     },
      { label: 'Zipper',               value: cfg.zipper                                        },
      { label: 'Water Resistance',     value: cfg.waterResistance                               },
      { label: 'Branding Method',      value: `${cfg.brandingMethod} (${cfg.stitchCount})`      },
      { label: 'Branding Placement',   value: cfg.brandingZone                                  },
      { label: 'Weight',               value: cfg.weight                                        },
      { label: 'MOQ',                  value: `${moq} Units`                                    },
      { label: 'Setup Fee',            value: cfg.setupFee                                      },
    ];
  },

  get sizeMetrics() {
    return [
      { label: 'Height',   value: cfg.dimensions.height },
      { label: 'Width',    value: cfg.dimensions.width  },
      { label: 'Depth',    value: cfg.dimensions.depth  },
      { label: 'Capacity', value: cfg.capacity          },
    ];
  },

  get sizeTableRows() {
    return [
      { spec: 'Height',            value: cfg.dimensions.height,   tolerance: '±1 cm'                             },
      { spec: 'Width',             value: cfg.dimensions.width,    tolerance: '±1 cm'                             },
      { spec: 'Depth',             value: cfg.dimensions.depth,    tolerance: '±0.5 cm'                           },
      { spec: 'Device Sleeve',     value: cfg.laptopCompatibility, tolerance: `Max ${cfg.laptopSleeveDimensions}`  },
      { spec: 'Weight',            value: cfg.weight,              tolerance: '±50 g'                             },
      { spec: 'Capacity (approx)', value: cfg.capacity,            tolerance: '±1 L'                              },
    ];
  },

  quantityOptions: cfg.quantityOptions,

  cta: {
    primary:   'Upload Design',
    secondary: 'Browse Designs',
    tertiary:  'Specs & Templates',
  },

  popularTemplates: [
    { id: 'tpl-elb-01', name: 'Corporate Minimal',   imageUrl: photos.hero1      },
    { id: 'tpl-elb-02', name: 'Executive Monogram',  imageUrl: photos.grey       },
    { id: 'tpl-elb-03', name: 'Bold Logo Centre',    imageUrl: photos.navy       },
    { id: 'tpl-elb-04', name: 'Two-Line Branding',   imageUrl: photos.embroidery },
    { id: 'tpl-elb-05', name: 'Icon + Text Stack',   imageUrl: photos.interior   },
    { id: 'tpl-elb-06', name: 'Premium Crest Style', imageUrl: photos.lifestyle  },
  ] as TemplateItem[],

  // ✅ description heading and paragraphs from productConfig — admin-editable
  description: {
    heading:    cfg.description.heading,
    paragraphs: cfg.description.paragraphs,
  },
};

// ── Breadcrumbs ───────────────────────────────────────────────────

export const breadcrumbs: BreadcrumbItem[] = [
  { label: 'Home',               href: '/'                                 },
  { label: 'Clothing, Caps & Bags', href: '/category/clothing-bags'        },
  { label: 'Bags & Backpacks',   href: '/category/bags-backpacks'          },
  // ✅ last crumb label from productConfig
  { label: cfg.name,             href: '/products/embroidered-laptop-bags' },
];

// ── Bag colours ───────────────────────────────────────────────────

export const galleryImages: GalleryImage[] = pageData.hero.images;
export const bagColors: BagColor[]         = cfg.availableColors;

// ── Branding method ───────────────────────────────────────────────
// ✅ label and desc both from productConfig — change brandingMethod
//    and this updates automatically.

export type BrandingMethod = 'embroidery';

export const brandingMethods: { key: BrandingMethod; label: string; desc: string }[] = [
  {
    key:   'embroidery',
    label: cfg.brandingMethod,
    desc:  `${cfg.stitchCount} — permanent, premium & fade-proof`,
  },
];

// ── Spec proxies (components import these) ────────────────────────

export const specifications = pageData.specifications;
export const sizeMetrics    = pageData.sizeMetrics;
export const sizeTableRows  = pageData.sizeTableRows;
export const features       = pageData.features;
export const popularTemplates: TemplateItem[] = pageData.popularTemplates;

// ── Product core (passed to ELBCustomization) ─────────────────────

export const product = {
  // ✅ All identity fields from productConfig
  title:        cfg.name,
  subtitle:     cfg.subtitle,
  sku:          cfg.sku,
  rating:       reviewSummary.average,
  reviewCount:  reviewSummary.total,
  price:        cfg.basePrice,
  priceTo:      cfg.maxPrice,
  priceCaption: pageData.pricing.caption,
  // ✅ Short description — admin-editable in productConfig
  description:  cfg.productDescription,
  deliveryTitle: pageData.delivery.title,
  deliveryBody:  pageData.delivery.body,
  // ✅ Hero highlights — all from productConfig fields
  heroHighlights: [
    `${cfg.brandingMethod} branding — permanent, fade-proof logo on every bag`,
    `Device protection — ${cfg.laptopCompatibility.toLowerCase()}`,
    `${cfg.compartments} — organised carry for working professionals`,
    `Bulk order support — from ${moq} units, ${cfg.setupFee.toLowerCase()}`,
  ],
  quantities: cfg.quantityOptions,
};

// ── Product Info section ──────────────────────────────────────────

// ✅ Title from productConfig — admin-editable
export const productInfoTitle = cfg.productInfoTitle;

// ✅ Bullets — structural fields only, no hardcoded product words
export const productInfoBullets = [
  `${cfg.brandingMethod} branding — permanent, fade-proof on every bag`,
  // ✅ Device/sleeve description from laptopCompatibility
  `${cfg.laptopCompatibility} — dedicated padded device sleeve`,
  // ✅ compartments from productConfig
  `${cfg.compartments} — organised professional carry`,
  `Available in ${colorNames}`,
  `MOQ ${moq} units with ${cfg.setupFee.toLowerCase()}`,
  'Ideal for employee welcome kits and executive gifts',
  'Suitable for employees, students and businesses',
  `Free digital ${cfg.brandingMethod.toLowerCase()} mockup before production begins`,
  `Pan-India delivery in ${cfg.standardProductionDays} business days`,
];

// ── Ordering steps ────────────────────────────────────────────────
// ✅ All product-specific words (embroidery, stitch density) replaced
//    with cfg.brandingMethod references.

export const orderingSteps = [
  {
    title:       'Select bag colour',
    // ✅ colorNames dynamic
    description: `Choose your preferred colour from the available options — ${colorNames}. All colours carry identical specification and the same ${cfg.brandingMethod.toLowerCase()} quality.`,
  },
  {
    title:       'Upload your artwork',
    // ✅ brandingMethod dynamic
    description: `Upload your logo or artwork in PDF, AI, EPS or high-resolution PNG. A free digital ${cfg.brandingMethod.toLowerCase()} mockup is generated within 24 hours.`,
  },
  {
    title:       'Approve the mockup',
    // ✅ brandingMethod dynamic — no "stitch density" hardcoded
    description: `Review your ${cfg.brandingMethod.toLowerCase()} layout and placement. Production begins only after your explicit approval — zero surprises.`,
  },
  {
    title:       'Receive your order',
    description: `Standard production takes ${cfg.standardProductionDays} business days. Express ${cfg.expressProductionDays}-day production available. Pan-India delivery with live tracking.`,
  },
];

// ── Benefits ──────────────────────────────────────────────────────
// ✅ All branding references use cfg.brandingMethod — no hardcoded "embroidery"

export const benefits = [
  {
    // ✅ title uses brandingMethod
    title:       `Permanent ${cfg.brandingMethod.toLowerCase()}`,
    // ✅ description uses brandingMethod
    description: `${cfg.brandingMethod} permanently bonds into the bag fabric during production — your logo will not fade, crack or peel through years of daily professional use.`,
  },
  {
    title:       'Premium construction',
    description: 'Every bag is built to corporate-grade standards with quality materials, durable hardware and a refined finish appropriate for executive gifting.',
  },
  {
    title:       `Low MOQ, ${cfg.setupFee.toLowerCase()}`,
    description: `Start from just ${moq} units with ${cfg.setupFee.toLowerCase()} — accessible for small targeted gifting lists and scalable to enterprise rollouts.`,
  },
];

// ── Delivery guidelines ───────────────────────────────────────────

export const deliveryGuidelines = [
  `Standard production takes ${cfg.standardProductionDays} business days after artwork approval and payment.`,
  `Express ${cfg.expressProductionDays}-day production is available at a surcharge — contact support to confirm availability.`,
  "Pan-India delivery via Printora's partner courier network. Tracking details shared on dispatch.",
  `Cash on Delivery available for standard orders below ${cfg.codThreshold} at select pin codes.`,
  `For orders above ${maxQty} units, dedicated account support and phased delivery can be arranged.`,
  'Contact support@printora.in for bulk enquiries, rush orders and corporate gifting packages.',
];

// ── Related products & FBT ─────────────────────────────────────────

export const relatedProducts: CarouselItem[] = [
  { id: 'rel-elb-01', title: 'Corporate Backpacks',     price: 'Rs. 799.00 – Rs. 1,599.00',   imageUrl: photos.backpack,  subtitle: 'Min. 10 units' },
  { id: 'rel-elb-02', title: 'Executive Laptop Bags',   price: 'Rs. 1,099.00 – Rs. 2,499.00', imageUrl: photos.hero1,     subtitle: 'Min. 8 units'  },
  { id: 'rel-elb-03', title: 'Business Messenger Bags', price: 'Rs. 699.00 – Rs. 1,299.00',   imageUrl: photos.messenger, subtitle: 'Min. 10 units' },
  { id: 'rel-elb-04', title: 'Travel Laptop Bags',      price: 'Rs. 999.00 – Rs. 1,999.00',   imageUrl: photos.travel,    subtitle: 'Min. 8 units'  },
  { id: 'rel-elb-05', title: 'Promotional Backpacks',   price: 'Rs. 549.00 – Rs. 999.00',     imageUrl: photos.backpack,  subtitle: 'Min. 20 units' },
  { id: 'rel-elb-06', title: 'Embroidered Duffle Bags', price: 'Rs. 849.00 – Rs. 1,799.00',   imageUrl: photos.duffle,    subtitle: 'Min. 8 units'  },
];

export const frequentlyBoughtTogether: CarouselItem[] = [
  { id: 'fbt-elb-01', title: 'Custom Pens',             price: 'Rs. 45.00',    imageUrl: photos.pen,    subtitle: '50 unit minimum' },
  { id: 'fbt-elb-02', title: 'Corporate Diaries',       price: 'Rs. 299.00',   imageUrl: photos.diary,  subtitle: '10 unit minimum' },
  { id: 'fbt-elb-03', title: 'Metal Water Bottles',     price: 'Rs. 449.00',   imageUrl: photos.bottle, subtitle: '10 unit minimum' },
  { id: 'fbt-elb-04', title: 'Employee Welcome Kits',   price: 'Rs. 1,299.00', imageUrl: photos.hero1,  subtitle: '5 unit minimum'  },
  { id: 'fbt-elb-05', title: 'Logo Mugs',               price: 'Rs. 199.00',   imageUrl: photos.mug,    subtitle: '10 unit minimum' },
  { id: 'fbt-elb-06', title: 'Corporate Polo T-Shirts', price: 'Rs. 399.00',   imageUrl: photos.polo,   subtitle: '10 unit minimum' },
];

// ── FAQ ───────────────────────────────────────────────────────────
// ✅ Every product-specific term (embroidery, padded sleeve,
//    stitch density) now references the appropriate productConfig
//    field. Change brandingMethod or compartments and the FAQ
//    answers update automatically.

export const faqs: FAQItem[] = [
  {
    question: `Can I add my company logo to the ${cfg.name.toLowerCase()}?`,
    answer:
      `Yes. Your company logo, brand name, monogram or custom design can be applied to ${cfg.brandingZone.toLowerCase()} using ${cfg.brandingMethod.toLowerCase()}. We accept artwork in PDF, AI, EPS, SVG and high-resolution PNG formats. A free digital ${cfg.brandingMethod.toLowerCase()} mockup is generated within 24 hours, allowing you to review and approve colour matching and placement before production begins.`,
  },
  {
    question: 'What branding method is used?',
    answer:
      `All Printora ${cfg.name.toLowerCase()} are branded using professional ${cfg.brandingMethod.toLowerCase()}. ${cfg.brandingMethod} permanently bonds your logo into the bag fabric during production — it will not fade, crack, peel or wash out through years of daily use. It is the premium branding method of choice for corporate gifting and executive products.`,
  },
  {
    question: 'Is the bag water resistant?',
    answer:
      `${cfg.waterResistance}. The compartment structure — ${cfg.compartments.toLowerCase()} — provides additional protection for your belongings. For extended exposure to heavy rain, we recommend using a dedicated rain cover.`,
  },
  {
    question: 'What device size does it support?',
    answer:
      `This bag accommodates ${cfg.laptopCompatibility.toLowerCase()}. The sleeve dimensions are ${cfg.laptopSleeveDimensions}. Refer to the Sizes tab for full dimension details. Contact support@printora.in to verify fitment for a specific device model before ordering.`,
  },
  {
    question: 'Is bulk ordering available?',
    answer:
      `Yes. Printora specialises in bulk corporate orders. Volume pricing tiers reduce the per-unit cost at progressively higher quantities. For orders above ${maxQty} units, contact our corporate sales team for a custom quote, dedicated account manager and phased delivery scheduling. All bulk orders include a complimentary pre-production digital mockup.`,
  },
  {
    question: 'What is the minimum order quantity?',
    answer:
      `The minimum order quantity (MOQ) is ${moq} units with ${cfg.setupFee.toLowerCase()}. This makes ${cfg.name.toLowerCase()} accessible for targeted gifting lists, pilot programmes and small-batch welcome kits as well as large enterprise rollouts. There is no upper limit on order quantity.`,
  },
  {
    question: 'Can I upload my own design?',
    answer:
      `Yes. Click Upload Design to submit your artwork file. We accept PDF, AI, EPS, SVG and high-resolution PNG or TIFF formats at 300 DPI minimum or in vector format. Our ${cfg.brandingMethod.toLowerCase()} team will prepare your artwork and generate a digital mockup for your approval within 24 hours. Production starts only after you explicitly approve the mockup.`,
  },
  {
    question: 'How long does delivery take?',
    answer:
      `Standard production takes ${cfg.standardProductionDays} business days from artwork approval and payment confirmation, followed by 1–3 business days for courier delivery depending on your location. Express ${cfg.expressProductionDays}-day production is available at a surcharge for urgent timelines. Pan-India delivery is available across all serviceable pin codes, with real-time tracking shared upon dispatch.`,
  },
  {
    question: 'Is Cash on Delivery available?',
    answer:
      `Yes. Cash on Delivery is available for standard orders below ${cfg.codThreshold} at select pin codes across India. COD orders follow the same production timeline and do not affect delivery speed. For orders above ${cfg.codThreshold} or outside COD-serviceable zones, prepaid payment via NEFT, UPI or credit/debit card is required.`,
  },
  {
    question: 'Are there discounts for large orders?',
    answer:
      'Yes. Volume discounts are applied automatically at higher quantity tiers. The larger your order, the lower your per-unit cost. For large orders, contact sales@printora.in for a custom quote with maximum volume discounts, priority production scheduling, and a dedicated account manager for your corporate programme.',
  },
];

export const tabFaqs = faqs.slice(0, 5);
