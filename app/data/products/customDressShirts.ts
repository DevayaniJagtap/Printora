import type { FilterGroup } from '@/app/types/filterTypes';

export type DressShirtColor = { name: string; hex: string };

export type DressShirtProduct = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  imageUrl: string;
  href: string;
  colors: DressShirtColor[];
  sizes: string[];
  material: string;
  fitType: string;
  brand: string;
  features: string[];
  deliveryDays: number;
  minOrderQty: number;
  featured?: boolean;
};

export type FAQItem = { question: string; answer: string };
export type SEOSection = { heading: string; body: string };

export type RelatedCategory = {
  name: string;
  href: string;
  imageUrl: string;
  itemCount: string;
};

export type FeaturePoint = { title: string; description: string };

/* ── Products ── */

export const dressShirtProducts: DressShirtProduct[] = [
  {
    id: 'ds-001',
    slug: 'classic-white-oxford-shirt',
    name: 'Classic White Oxford Shirt',
    shortDescription: 'Timeless white dress shirt in premium 100% cotton with a crisp finish — ideal for offices and client meetings.',
    price: 799,
    rating: 4.5,
    reviewCount: 234,
    badge: 'Best Seller',
    imageUrl: 'https://images.pexels.com/photos/3028278/pexels-photo-3028278.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
    href: '/products/custom-dress-shirts/classic-white-oxford-shirt',
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Light Blue', hex: '#BFDBFE' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    material: '100% Cotton',
    fitType: 'Regular Fit',
    brand: 'PrintoraPro',
    features: ['Wrinkle-resistant', 'Easy care', 'Logo embroidery ready'],
    deliveryDays: 5,
    minOrderQty: 1,
    featured: true,
  },
  {
    id: 'ds-002',
    slug: 'navy-executive-dress-shirt',
    name: 'Navy Executive Dress Shirt',
    shortDescription: 'Authority navy dress shirt for executives and corporate leaders. Structured collar, premium cotton blend.',
    price: 899,
    rating: 4.3,
    reviewCount: 186,
    imageUrl: 'https://images.pexels.com/photos/3755706/pexels-photo-3755706.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
    href: '/products/custom-dress-shirts/navy-executive-dress-shirt',
    colors: [
      { name: 'Navy', hex: '#1E3A8A' },
      { name: 'White', hex: '#FFFFFF' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'],
    material: 'Cotton Blend',
    fitType: 'Regular Fit',
    brand: 'PrintoraElite',
    features: ['Wrinkle-resistant', 'Moisture-wicking', 'Corporate ready'],
    deliveryDays: 5,
    minOrderQty: 1,
    featured: true,
  },
  {
    id: 'ds-003',
    slug: 'embroidered-corporate-shirt',
    name: 'Embroidered Corporate Shirt',
    shortDescription: 'Professional shirt with premium chest-area embroidery. Perfect for hotel staff, airlines, and corporate branding.',
    price: 1199,
    originalPrice: 1399,
    rating: 4.7,
    reviewCount: 412,
    badge: 'Premium',
    imageUrl: 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
    href: '/products/custom-dress-shirts/embroidered-corporate-shirt',
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Sky Blue', hex: '#7DD3FC' },
      { name: 'Grey', hex: '#9CA3AF' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    material: '100% Cotton',
    fitType: 'Slim Fit',
    brand: 'PrintoraElite',
    features: ['Custom embroidery', 'Staff uniform friendly', '8-colour thread range'],
    deliveryDays: 7,
    minOrderQty: 12,
    featured: true,
  },
  {
    id: 'ds-004',
    slug: 'slim-fit-business-shirt',
    name: 'Slim Fit Business Shirt',
    shortDescription: 'Contemporary slim profile that moves with you. Cotton blend construction, subtle sheen finish.',
    price: 999,
    rating: 4.4,
    reviewCount: 319,
    imageUrl: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
    href: '/products/custom-dress-shirts/slim-fit-business-shirt',
    colors: [
      { name: 'Blue', hex: '#2563EB' },
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Grey', hex: '#6B7280' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    material: 'Cotton Blend',
    fitType: 'Slim Fit',
    brand: 'PrintoraPro',
    features: ['4-way stretch', 'Quick-dry', 'Slim collar'],
    deliveryDays: 5,
    minOrderQty: 1,
    featured: true,
  },
  {
    id: 'ds-005',
    slug: 'custom-logo-dress-shirt',
    name: 'Custom Logo Dress Shirt',
    shortDescription: 'Fully customisable dress shirt with chest, sleeve, and back print or embroidery options.',
    price: 1399,
    rating: 4.6,
    reviewCount: 278,
    badge: 'Customisable',
    imageUrl: 'https://images.pexels.com/photos/2466756/pexels-photo-2466756.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
    href: '/products/custom-dress-shirts/custom-logo-dress-shirt',
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Navy', hex: '#1E3A8A' },
      { name: 'Black', hex: '#111827' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'],
    material: '100% Cotton',
    fitType: 'Regular Fit',
    brand: 'PrintoraCustom',
    features: ['3-zone print option', 'Pantone colour match', 'Free digital proof'],
    deliveryDays: 7,
    minOrderQty: 6,
  },
  {
    id: 'ds-006',
    slug: 'womens-formal-blouse',
    name: "Women's Formal Blouse",
    shortDescription: "Tailored blouse for professional women. Flattering cut, premium fabric, and comfortable all-day fit.",
    price: 849,
    rating: 4.5,
    reviewCount: 203,
    imageUrl: 'https://images.pexels.com/photos/769749/pexels-photo-769749.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
    href: '/products/custom-dress-shirts/womens-formal-blouse',
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Pink', hex: '#F9A8D4' },
      { name: 'Light Blue', hex: '#BFDBFE' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    material: 'Cotton Blend',
    fitType: 'Regular Fit',
    brand: 'PrintoraPro',
    features: ['Feminine silhouette', 'Anti-static fabric', 'Easy iron'],
    deliveryDays: 5,
    minOrderQty: 1,
  },
  {
    id: 'ds-007',
    slug: 'oxford-classic-dress-shirt',
    name: 'Oxford Classic Dress Shirt',
    shortDescription: 'Budget-friendly dress shirt with a traditional Oxford weave. Great for team uniforms and everyday office wear.',
    price: 749,
    rating: 4.2,
    reviewCount: 156,
    imageUrl: 'https://images.pexels.com/photos/1300550/pexels-photo-1300550.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
    href: '/products/custom-dress-shirts/oxford-classic-dress-shirt',
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Blue', hex: '#3B82F6' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    material: '100% Cotton',
    fitType: 'Regular Fit',
    brand: 'PrintoraBasic',
    features: ['Oxford weave', 'Button-down collar', 'Print-friendly chest'],
    deliveryDays: 5,
    minOrderQty: 1,
  },
  {
    id: 'ds-008',
    slug: 'double-cuff-formal-shirt',
    name: 'Double Cuff Formal Shirt',
    shortDescription: 'Luxury dress shirt with French/double cuffs for cufflinks. Ideal for boardrooms, black-tie events, and VIP gifting.',
    price: 1099,
    originalPrice: 1249,
    rating: 4.8,
    reviewCount: 523,
    badge: 'Top Rated',
    imageUrl: 'https://images.pexels.com/photos/2220316/pexels-photo-2220316.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
    href: '/products/custom-dress-shirts/double-cuff-formal-shirt',
    colors: [
      { name: 'White', hex: '#FFFFFF' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    material: '100% Cotton',
    fitType: 'Regular Fit',
    brand: 'PrintoraElite',
    features: ['French cuff', 'Cufflink-compatible', 'Premium Egyptian cotton'],
    deliveryDays: 7,
    minOrderQty: 1,
  },
  {
    id: 'ds-009',
    slug: 'mandarin-collar-shirt',
    name: 'Mandarin Collar Shirt',
    shortDescription: 'Minimalist Mandarin/band collar shirt for modern professionals. Sleek, contemporary, and highly versatile.',
    price: 899,
    rating: 4.1,
    reviewCount: 142,
    imageUrl: 'https://images.pexels.com/photos/1043323/pexels-photo-1043323.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
    href: '/products/custom-dress-shirts/mandarin-collar-shirt',
    colors: [
      { name: 'Black', hex: '#111827' },
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Navy', hex: '#1E3A8A' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    material: 'Polyester',
    fitType: 'Slim Fit',
    brand: 'PrintoraPro',
    features: ['Band collar', 'Breathable polyester', 'Modern silhouette'],
    deliveryDays: 5,
    minOrderQty: 1,
  },
  {
    id: 'ds-010',
    slug: 'herringbone-weave-shirt',
    name: 'Herringbone Weave Shirt',
    shortDescription: 'Textured herringbone weave that adds subtle depth to a boardroom look. Premium cotton blend.',
    price: 1249,
    rating: 4.6,
    reviewCount: 198,
    imageUrl: 'https://images.pexels.com/photos/3775120/pexels-photo-3775120.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
    href: '/products/custom-dress-shirts/herringbone-weave-shirt',
    colors: [
      { name: 'Grey', hex: '#6B7280' },
      { name: 'Blue', hex: '#3B82F6' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    material: 'Cotton Blend',
    fitType: 'Regular Fit',
    brand: 'PrintoraElite',
    features: ['Herringbone texture', 'Self-facing placket', 'Premium cuffs'],
    deliveryDays: 7,
    minOrderQty: 1,
  },
  {
    id: 'ds-011',
    slug: 'cotton-linen-blend-shirt',
    name: 'Cotton Linen Blend Shirt',
    shortDescription: 'Breathable linen-cotton blend perfect for warm climates. Relaxed, polished, and comfortable all day.',
    price: 979,
    rating: 4.3,
    reviewCount: 167,
    imageUrl: 'https://images.pexels.com/photos/4753986/pexels-photo-4753986.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
    href: '/products/custom-dress-shirts/cotton-linen-blend-shirt',
    colors: [
      { name: 'Beige', hex: '#D4B896' },
      { name: 'White', hex: '#FFFFFF' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    material: 'Linen Blend',
    fitType: 'Relaxed Fit',
    brand: 'PrintoraPro',
    features: ['Natural fibre', 'Summer ready', 'Anti-bacterial'],
    deliveryDays: 5,
    minOrderQty: 1,
  },
  {
    id: 'ds-012',
    slug: 'premium-striped-dress-shirt',
    name: 'Premium Striped Dress Shirt',
    shortDescription: 'Classic business stripe in two-tone yarn that pairs with any corporate wardrobe. Slim-fit cotton blend.',
    price: 1149,
    rating: 4.5,
    reviewCount: 289,
    imageUrl: 'https://images.pexels.com/photos/3775092/pexels-photo-3775092.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
    href: '/products/custom-dress-shirts/premium-striped-dress-shirt',
    colors: [
      { name: 'Blue', hex: '#3B82F6' },
      { name: 'White', hex: '#FFFFFF' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    material: 'Cotton Blend',
    fitType: 'Slim Fit',
    brand: 'PrintoraElite',
    features: ['Two-tone yarn stripe', 'Spread collar', 'Chest pocket'],
    deliveryDays: 5,
    minOrderQty: 1,
  },
];

/* ── Filter groups ── */

export const dressShirtFilterGroups: FilterGroup[] = [
  {
    id: 'priceRange',
    label: 'Price Range',
    options: [
      { value: 'under-800',  label: 'Under ₹800'        },
      { value: '800-1000',   label: '₹800 – ₹1,000'     },
      { value: '1000-1500',  label: '₹1,000 – ₹1,500'   },
      { value: 'above-1500', label: 'Above ₹1,500'      },
    ],
  },
  {
    id: 'color',
    label: 'Colour',
    options: [
      { value: 'White',      label: 'White'       },
      { value: 'Blue',       label: 'Blue'        },
      { value: 'Navy',       label: 'Navy'        },
      { value: 'Black',      label: 'Black'       },
      { value: 'Grey',       label: 'Grey'        },
      { value: 'Pink',       label: 'Pink'        },
      { value: 'Light Blue', label: 'Light Blue'  },
      { value: 'Beige',      label: 'Beige'       },
    ],
  },
  {
    id: 'size',
    label: 'Size',
    options: [
      { value: 'XS',   label: 'XS'   },
      { value: 'S',    label: 'S'    },
      { value: 'M',    label: 'M'    },
      { value: 'L',    label: 'L'    },
      { value: 'XL',   label: 'XL'   },
      { value: 'XXL',  label: 'XXL'  },
      { value: 'XXXL', label: 'XXXL' },
    ],
  },
  {
    id: 'brand',
    label: 'Brand',
    options: [
      { value: 'PrintoraBasic',  label: 'Printora Basic'  },
      { value: 'PrintoraPro',    label: 'Printora Pro'    },
      { value: 'PrintoraElite',  label: 'Printora Elite'  },
      { value: 'PrintoraCustom', label: 'Printora Custom' },
    ],
  },
  {
    id: 'material',
    label: 'Material',
    options: [
      { value: '100% Cotton',  label: '100% Cotton'   },
      { value: 'Cotton Blend', label: 'Cotton Blend'  },
      { value: 'Polyester',    label: 'Polyester'     },
      { value: 'Linen Blend',  label: 'Linen Blend'   },
    ],
  },
  {
    id: 'fitType',
    label: 'Fit Type',
    options: [
      { value: 'Regular Fit', label: 'Regular Fit' },
      { value: 'Slim Fit',    label: 'Slim Fit'    },
      { value: 'Relaxed Fit', label: 'Relaxed Fit' },
    ],
  },
];

/* ── FAQs ── */

export const dressShirtFAQs: FAQItem[] = [
  {
    question: 'What is the minimum order quantity for custom dress shirts?',
    answer: 'We accept orders from as little as 1 piece with no minimum. However, bulk orders of 12+ shirts receive a 15% discount, and orders of 50+ receive a 25% discount — ideal for corporate teams and uniform programmes.',
  },
  {
    question: 'How long does delivery take?',
    answer: 'Standard delivery is 5–7 working days for most shirts. Embroidered or custom-print shirts may require 7–10 working days depending on complexity. Rush orders can be arranged — contact our team for availability.',
  },
  {
    question: 'Can I add my company logo to the shirts?',
    answer: 'Absolutely. We offer chest embroidery, sleeve print, and back print. Embroidery is the most professional and durable option for logos. Send us your artwork in AI, EPS, or high-resolution PNG format and we will prepare a free digital proof before production.',
  },
  {
    question: 'What file formats are accepted for custom print or embroidery?',
    answer: 'For best results, please provide vector files (AI, EPS, SVG) or high-resolution PNG/PDF (at least 300 DPI at print size). If you only have a JPG or low-resolution file, our design team can assist with recreation at no extra charge.',
  },
  {
    question: 'Do you offer bulk discounts for corporate orders?',
    answer: 'Yes. Our volume pricing tiers are: 1–11 shirts (standard price), 12–49 shirts (15% off), 50–99 shirts (25% off), 100+ shirts (custom quote). We also offer exclusive pricing for recurring orders and annual uniform contracts.',
  },
  {
    question: 'What sizes are available?',
    answer: 'We stock XS through XXXL for most styles. Custom sizing is available for bulk orders of 50+. Our size chart is available on each product page and we recommend ordering a sample before a full-run bulk order.',
  },
  {
    question: 'Can I get a sample before placing a bulk order?',
    answer: 'Yes. We strongly recommend ordering a plain or printed sample before committing to a large quantity. Samples are charged at the standard single-unit price. Please note sample production may take an additional 2–3 working days.',
  },
  {
    question: 'What is your return or exchange policy?',
    answer: 'For quality defects or incorrect items, we offer a full replacement or refund within 7 days of delivery. Since custom-printed and embroidered items are made to order, returns for change of mind are not accepted — please review your digital proof carefully before approving production.',
  },
];

/* ── SEO content ── */

export const dressShirtSEOSections: SEOSection[] = [
  {
    heading: 'Why Businesses Choose Custom Dress Shirts',
    body: 'A well-dressed team signals professionalism before a word is spoken. Custom dress shirts from Printora help brands project a consistent, polished image across every customer touchpoint — from front-of-house hospitality staff to boardroom executives. Our shirts are constructed from carefully selected fabrics including 100% Egyptian cotton, premium cotton blends, and breathable linen mixes to ensure comfort during long working hours. Whether you need 5 shirts for a leadership team or 500 for a hotel group, Printora scales with your requirements without compromising on quality or turnaround speed.',
  },
  {
    heading: 'Benefits of Embroidered Office Wear',
    body: 'Embroidery is the gold standard for corporate apparel branding. Unlike screen printing which can crack or fade over repeated washes, professionally machine-stitched embroidery is highly durable, dimensionally textured, and adds a premium tactile quality that clients notice. Printora uses digital embroidery machines capable of rendering logos up to 12 colours with exact Pantone matching. Placement options include the left chest (most common), right sleeve, collar stand, and back yoke. Minimum order for embroidery services starts at 12 pieces.',
  },
  {
    heading: 'Corporate Branding Solutions with Custom Shirts',
    body: 'Custom dress shirts are just one component of a cohesive corporate wardrobe. Printora offers a complete range of branded apparel — polo shirts, caps, bags, and aprons — all with consistent branding and colour matching across product lines. Our in-house design team can help you build a full corporate style guide, ensuring every wearable item reinforces your brand identity. For large organisations, we also offer managed uniform programmes with scheduled replenishment, size-hold inventory, and direct-to-employee delivery.',
  },
];

/* ── Related categories ── */

export const dressShirtRelatedCategories: RelatedCategory[] = [
  {
    name: 'Custom Polo T-Shirts',
    href: '/products/custom-polo-tshirt',
    imageUrl: 'https://cms.cloudinary.vpsvc.com/image/upload/c_scale,dpr_auto,f_auto,w_450/India%20LOB/NVHP/New%20Home%20Page/NEW%20-%20NVHP%20Tiles/Top%20Selling%20Bulk%20Products/IN_NVHPTiles_PoloT-Shirts_01',
    itemCount: '12 styles',
  },
  {
    name: 'Custom T-Shirts',
    href: '/category/clothing-bags',
    imageUrl: 'https://images.pexels.com/photos/6804601/pexels-photo-6804601.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=350&w=350',
    itemCount: '8 styles',
  },
  {
    name: 'Custom Caps',
    href: '/clothing-bags/custom-caps',
    imageUrl: 'https://cms.cloudinary.vpsvc.com/image/upload/c_scale,dpr_auto,f_auto,w_450/India%20LOB/NVHP/New%20Home%20Page/NEW%20-%20NVHP%20Tiles/Trending%20Products/Printed-Caps_01',
    itemCount: '10 styles',
  },
  {
    name: 'Embroidered Laptop Bags',
    href: '/products/embroidered-laptop-bags',
    imageUrl: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=350&w=350',
    itemCount: '6 styles',
  },
  {
    name: 'Corporate Aprons',
    href: '/category/clothing-bags',
    imageUrl: 'https://images.pexels.com/photos/4252137/pexels-photo-4252137.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=350&w=350',
    itemCount: '5 styles',
  },
  {
    name: 'Corporate Uniforms',
    href: '/category/clothing-bags',
    imageUrl: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=350&w=350',
    itemCount: '15 styles',
  },
];

/* ── Features ── */

export const dressShirtFeatures: FeaturePoint[] = [
  {
    title: 'Premium Fabrics',
    description: 'Egyptian cotton, linen blends, and high-grade polyester sourced for durability and all-day comfort.',
  },
  {
    title: 'Professional Embroidery',
    description: 'Up to 12-colour digital embroidery with exact Pantone matching for crisp, lasting logos.',
  },
  {
    title: 'Bulk Order Discounts',
    description: 'Save 15% on 12+ shirts and 25% on 50+ shirts. Custom quotes available for 100+ pieces.',
  },
  {
    title: 'Fast Turnaround',
    description: '5–7 working day standard delivery. Express options available for urgent requirements.',
  },
  {
    title: 'Free Design Support',
    description: 'Our in-house design team prepares a free digital proof so you see exactly what you\'re getting.',
  },
  {
    title: 'Satisfaction Guarantee',
    description: 'If your order arrives with a quality defect, we replace or refund — no questions asked.',
  },
];

/* ── Hero data ── */

export const dressShirtHero = {
  eyebrow: 'Clothing & Bags',
  title: 'Custom Dress Shirts',
  description: 'Elevate your corporate identity with premium custom dress shirts. Professional embroidery, precision printing, and expert tailoring for teams of any size.',
  chips: ['Premium Office Wear', 'Corporate Branding', 'Embroidery Ready', 'Business Uniforms', 'Bulk Orders Welcome'],
  bannerImageUrl: 'https://images.pexels.com/photos/3028278/pexels-photo-3028278.jpeg?auto=compress&cs=tinysrgb&w=900&h=700&fit=crop',
};
