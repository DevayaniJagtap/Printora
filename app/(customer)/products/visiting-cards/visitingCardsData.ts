/* ─────────────────────────────────────────────────────
   Printora – Standard Visiting Cards  ·  Data File
   ───────────────────────────────────────────────────── */

export type GalleryImage   = { src: string; alt: string };
export type BreadcrumbItem = { label: string; href: string };

export type PaperStockKey =
  | 'standard-glossy'
  | 'standard-matte'
  | 'premium-glossy-laminated'
  | 'premium-matte-laminated'
  | 'premium-plus-glossy';

export type CornerKey = 'standard' | 'rounded';

export type PaperStockOption = {
  key: PaperStockKey;
  label: string;
  description: string;
  surcharge: number;          // ₹ added to base price
  imageUrl: string;
  badge?: string;
};

export type CornerOption = {
  key: CornerKey;
  label: string;
  description: string;
  imageUrl: string;
};

export type QuantityTier = {
  qty: number;
  basePrice: number;          // ₹ for this qty at standard stock
  perCard: number;            // ₹ per card
};

export type TemplateVariant = {
  colorName: string;
  color: string;   // hex
  image: string;
};

export type TemplateCard = {
  id: string;
  name: string;
  variants: TemplateVariant[];
};

export type CarouselItem = {
  id: string;
  title: string;
  price: string;
  imageUrl: string;
  subtitle?: string;
};

export type VCReview = {
  id: string;
  name: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified: boolean;
  response?: string;
};

export type FAQItem = { q: string; a: string };

// ── Photography ───────────────────────────────────────

const photos = {
  card1: '/images/visiting-cards/glossy-visiting-card.jpg',
  card2: '/images/visiting-cards/matte-visiting-card.jpg',
  card3: '/images/visiting-cards/premium-visiting-card.jpg',
  card4: '/images/visiting-cards/soft-touch-visiting-card.jpg',
  promo: '/images/visiting-cards/luxury-visiting-card.jpg',
  holder:'https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  postcard:'https://images.pexels.com/photos/4792509/pexels-photo-4792509.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  pen:   'https://images.pexels.com/photos/6456218/pexels-photo-6456218.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  bag:   'https://images.pexels.com/photos/4618583/pexels-photo-4618583.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
};

// ── Breadcrumbs ───────────────────────────────────────

export const breadcrumbs: BreadcrumbItem[] = [
  { label: 'Home',           href: '/' },
  { label: 'Stationery',     href: '/dashboard' },
  { label: 'Visiting Cards', href: '/products/visiting-cards' },
];

// ── Gallery ───────────────────────────────────────────

export const galleryImages: GalleryImage[] = [
  { src: photos.card1, alt: 'Premium printed visiting cards – front view' },
  { src: photos.card2, alt: 'Business card stack – matte finish' },
  { src: photos.card3, alt: 'Visiting cards close-up – glossy laminated' },
  { src: photos.card4, alt: 'Custom card on desk – premium paper stock' },
];

// ── Product core ──────────────────────────────────────

export const product = {
  title:        'Standard Visiting Cards',
  sku:          'PR-VC-001',
  rating:       4.8,
  reviewCount:  1247,
  description:  'Make a lasting first impression with Printora visiting cards. Choose from five premium paper stocks, standard or rounded corners, and full-colour two-sided printing. Every order is proofed digitally before production.',
  featureBullets: [
    'Premium quality full-colour printing',
    'Multiple paper stock options including laminated',
    'Rounded & standard corner choices',
    'Fast delivery — standard and same-day options',
    'Bulk order discounts from 100 to 5000 units',
  ],
  deliveryTitle: 'Delivery from 3–5 business days',
  deliveryBody:  'Rush and same-day options available in select cities. Cash on Delivery accepted on standard orders.',
  heroHighlights: [
    'Both sides printed at no extra cost',
    'Digital proof before every order',
    'Minimum order: 100 cards',
  ],
};

// ── Paper stock options ───────────────────────────────

export const paperStockOptions: PaperStockOption[] = [
  {
    key: 'standard-glossy',
    label: 'Standard Glossy',
    description: '350 GSM card with a bright, high-gloss finish. Great for colourful designs.',
    surcharge: 0,
    imageUrl: photos.card1,
  },
  {
    key: 'standard-matte',
    label: 'Standard Matte',
    description: '350 GSM card with a smooth matte finish. Easy to write on.',
    surcharge: 0,
    imageUrl: photos.card2,
  },
  {
    key: 'premium-glossy-laminated',
    label: 'Premium Glossy Laminated',
    description: '400 GSM with a gloss laminate layer for a premium, durable feel.',
    surcharge: 50,
    imageUrl: photos.card3,
    badge: 'Popular',
  },
  {
    key: 'premium-matte-laminated',
    label: 'Premium Matte Laminated',
    description: '400 GSM with a soft-touch matte laminate. Luxuriously tactile.',
    surcharge: 50,
    imageUrl: photos.card4,
    badge: 'Popular',
  },
  {
    key: 'premium-plus-glossy',
    label: 'Premium Plus Glossy',
    description: '450 GSM ultra-thick glossy stock for maximum impact and prestige.',
    surcharge: 100,
    imageUrl: photos.card1,
    badge: 'Best quality',
  },
];

// ── Corner options ────────────────────────────────────

export const cornerOptions: CornerOption[] = [
  {
    key: 'standard',
    label: 'Standard',
    description: 'Classic square corners — the traditional visiting card shape.',
    imageUrl: photos.card1,
  },
  {
    key: 'rounded',
    label: 'Rounded',
    description: 'Softly rounded corners for a modern, premium appearance.',
    imageUrl: photos.card2,
  },
];

// ── Quantity / pricing tiers ──────────────────────────

export const quantityTiers: QuantityTier[] = [
  { qty: 100,  basePrice: 200,  perCard: 2.00  },
  { qty: 250,  basePrice: 450,  perCard: 1.80  },
  { qty: 500,  basePrice: 800,  perCard: 1.60  },
  { qty: 1000, basePrice: 1400, perCard: 1.40  },
  { qty: 2500, basePrice: 3000, perCard: 1.20  },
  { qty: 5000, basePrice: 5500, perCard: 1.10  },
];

// ── Template carousel ─────────────────────────────────

export const popularTemplates: TemplateCard[] = [
  {
    id: 'tpl-01',
    name: 'Corporate Classic',
    variants: [
      { colorName: 'Navy Blue',     color: '#1B365D', image: photos.card1 },
      { colorName: 'Slate Gray',    color: '#64748B', image: photos.card2 },
      { colorName: 'Forest Green',  color: '#2D5A27', image: photos.card3 },
      { colorName: 'Crimson Red',   color: '#9B1C1C', image: photos.card4 },
    ],
  },
  {
    id: 'tpl-02',
    name: 'Executive Gold',
    variants: [
      { colorName: 'Wine Red',      color: '#6A0D25', image: photos.card4 },
      { colorName: 'Antique Gold',  color: '#B8860B', image: photos.card1 },
      { colorName: 'Forest Green',  color: '#2D5A27', image: photos.card3 },
      { colorName: 'Navy Blue',     color: '#1B365D', image: photos.card2 },
    ],
  },
  {
    id: 'tpl-03',
    name: 'Modern Professional',
    variants: [
      { colorName: 'Bold Red',      color: '#DC2626', image: photos.card3 },
      { colorName: 'Ocean Blue',    color: '#2563EB', image: photos.card1 },
      { colorName: 'Cyan',          color: '#0891B2', image: photos.card2 },
      { colorName: 'Lime Green',    color: '#65A30D', image: photos.card4 },
    ],
  },
  {
    id: 'tpl-04',
    name: 'Luxury Premium',
    variants: [
      { colorName: 'Royal Purple',  color: '#6D28D9', image: photos.card2 },
      { colorName: 'Dark Green',    color: '#14532D', image: photos.card3 },
      { colorName: 'Rich Gold',     color: '#D4AF37', image: photos.card1 },
      { colorName: 'Jet Black',     color: '#0F172A', image: photos.card4 },
      { colorName: 'Deep Maroon',   color: '#7F1D1D', image: photos.card2 },
    ],
  },
];

// ── Related products ──────────────────────────────────

export const relatedProducts: CarouselItem[] = [
  { id: 'rel-vc-01', title: 'Rounded Corner Visiting Cards', price: 'Rs. 220.00',  imageUrl: photos.card2, subtitle: 'Min. 100 units' },
  { id: 'rel-vc-02', title: 'Classic Visiting Cards',        price: 'Rs. 200.00',  imageUrl: photos.card1, subtitle: 'Min. 100 units' },
  { id: 'rel-vc-03', title: 'Leaf Visiting Cards',           price: 'Rs. 350.00',  imageUrl: photos.card3, subtitle: 'Min. 50 units'  },
  { id: 'rel-vc-04', title: 'Magnetic Visiting Cards',       price: 'Rs. 699.00',  imageUrl: photos.card4, subtitle: 'Min. 25 units'  },
  { id: 'rel-vc-05', title: 'QR Code Visiting Cards',        price: 'Rs. 250.00',  imageUrl: photos.card1, subtitle: 'Min. 100 units' },
  { id: 'rel-vc-06', title: 'Spot UV Visiting Cards',        price: 'Rs. 499.00',  imageUrl: photos.card2, subtitle: 'Min. 100 units' },
];

// ── Frequently bought together ────────────────────────

export const frequentlyBoughtTogether: CarouselItem[] = [
  { id: 'fbt-vc-01', title: 'Metal Visiting Card Holder',  price: 'Rs. 349.00', imageUrl: photos.holder,   subtitle: '1 unit minimum'  },
  { id: 'fbt-vc-02', title: 'Raised Foil Postcards',       price: 'Rs. 599.00', imageUrl: photos.postcard,  subtitle: '50 unit minimum' },
  { id: 'fbt-vc-03', title: 'Wooden Diary with Pen',       price: 'Rs. 799.00', imageUrl: photos.postcard,  subtitle: '1 unit minimum'  },
  { id: 'fbt-vc-04', title: 'Canvas Roll',                 price: 'Rs. 999.00', imageUrl: photos.bag,       subtitle: '1 unit minimum'  },
  { id: 'fbt-vc-05', title: 'Branded Pens',                price: 'Rs. 49.00',  imageUrl: photos.pen,       subtitle: '50 unit minimum' },
  { id: 'fbt-vc-06', title: 'Customised Potli Bags',       price: 'Rs. 249.00', imageUrl: photos.bag,       subtitle: '10 unit minimum' },
];

// ── Review summary ────────────────────────────────────

export const reviewSummary = {
  average: 4.8,
  total: 1247,
  distribution: [
    { rating: 5, count: 982 },
    { rating: 4, count: 178 },
    { rating: 3, count: 52  },
    { rating: 2, count: 22  },
    { rating: 1, count: 13  },
  ],
};

// ── Reviews ───────────────────────────────────────────

export const reviews: VCReview[] = [
  {
    id: 'vc-rev-01',
    name: 'Anjali S.',
    rating: 5,
    title: 'Exactly what I needed for my startup',
    body:  'Ordered 500 Premium Glossy Laminated cards and they arrived ahead of schedule. The print quality was flawless — our logo colour matched our brand guide perfectly.',
    date:  '5 June 2026',
    verified: true,
    response: 'Thank you, Anjali! We look forward to supporting your brand at every milestone.',
  },
  {
    id: 'vc-rev-02',
    name: 'Kiran M.',
    rating: 5,
    title: 'Best value visiting cards I have ordered',
    body:  'Compared to other vendors, Printora gave us thicker cards at a lower price. The rounded corners option made them look far more premium than the price suggests.',
    date:  '1 June 2026',
    verified: true,
  },
  {
    id: 'vc-rev-03',
    name: 'Deepa R.',
    rating: 4,
    title: 'Great quality, slight delay on delivery',
    body:  'The matte laminated cards look stunning. Delivery took one extra day beyond the estimate, but the quality more than made up for it. Will reorder.',
    date:  '25 May 2026',
    verified: true,
  },
  {
    id: 'vc-rev-04',
    name: 'Suresh P.',
    rating: 5,
    title: 'Premium Plus stock is worth every rupee',
    body:  'The 450 GSM Premium Plus cards are noticeably thicker than anything else on the market at this price. Every client who receives one comments on the quality.',
    date:  '18 May 2026',
    verified: true,
  },
];

// ── FAQ ───────────────────────────────────────────────

export const faqs: FAQItem[] = [
  {
    q: 'How do I get started making visiting cards?',
    a: 'Select your paper stock, corners, and quantity, then click "Browse Designs" to choose from our template library or "Upload Design" to use your own artwork. A digital proof is shared before production begins.',
  },
  {
    q: 'What size are standard visiting cards?',
    a: 'Standard visiting cards are 88.9 × 50.8 mm (3.5 × 2 inches). All templates are pre-sized to these dimensions with bleed and safe-area guides included.',
  },
  {
    q: 'Is there an extra fee for back-side printing?',
    a: 'No — both sides are included at no additional cost in every order. You can have different designs on front and back.',
  },
  {
    q: 'Do you provide design templates?',
    a: 'Yes. Our template library has hundreds of professionally designed visiting card templates. All templates are fully customisable with your name, logo, and contact details.',
  },
  {
    q: 'What are rounded corners?',
    a: 'Rounded corners replace the standard 90-degree cut with a gentle curve (3 mm radius). They give cards a softer, more contemporary feel and are popular for creative and professional profiles.',
  },
  {
    q: 'Which paper stock is best for my cards?',
    a: 'For everyday professional use, Standard Glossy or Matte are excellent choices. For a premium impression, Premium Glossy or Matte Laminated add a tactile quality that clients notice. Premium Plus Glossy (450 GSM) is the thickest and most prestigious option.',
  },
  {
    q: 'Can I order a sample card before bulk printing?',
    a: 'Yes. You can place a minimum order of 100 cards as a proof run. We recommend this before committing to a 1000+ order, especially if you are using a new design.',
  },
  {
    q: 'Is bulk order support available?',
    a: 'Yes. Orders of 1000 units or more receive dedicated support from our bulk order team. We can assist with design consistency across large batches and multi-location delivery.',
  },
];
