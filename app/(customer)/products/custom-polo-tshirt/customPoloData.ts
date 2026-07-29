export type GalleryImage = {
  src: string;
  alt: string;
};

export type BreadcrumbItem = {
  label: string;
  href: string;
};

export type SwatchColor = {
  name: string;
  value: string;
  label: string;
};

export type DetailItem = {
  label: string;
  value: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type DetailTab = {
  id: 'features' | 'specifications' | 'sizes' | 'faq';
  label: string;
  intro: string;
  bullets?: string[];
  details?: DetailItem[];
  faqs?: FAQItem[];
};

export type InfoBlock = {
  title: string;
  body: string;
};

export type Benefit = {
  title: string;
  description: string;
};

export type OrderingStep = {
  title: string;
  description: string;
};

export type DeliveryPoint = {
  title: string;
  description: string;
};

export type ProductCard = {
  id: string;
  title: string;
  price: string;
  imageUrl: string;
  subtitle?: string;
};

export type BundleItem = {
  id: string;
  title: string;
  price: string;
  imageUrl: string;
  subtitle?: string;
};

export type Review = {
  id: string;
  name: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  fit: 'Loose' | 'Just Right' | 'Tight';
  verified: boolean;
};

const productPhotography = {
  mensPolo:
    'https://images.pexels.com/photos/6804601/pexels-photo-6804601.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  womensPolo:
    'https://images.pexels.com/photos/12002146/pexels-photo-12002146.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  golfPolo:
    'https://images.pexels.com/photos/9207240/pexels-photo-9207240.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  corporatePolo:
    'https://images.pexels.com/photos/7689759/pexels-photo-7689759.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  cap:
    'https://images.pexels.com/photos/9775723/pexels-photo-9775723.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  toteBag:
    'https://images.pexels.com/photos/4618583/pexels-photo-4618583.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  apron:
    'https://images.pexels.com/photos/20509791/pexels-photo-20509791.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  merchandise:
    'https://images.pexels.com/photos/7718712/pexels-photo-7718712.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
};

export const breadcrumbs: BreadcrumbItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Custom Apparel', href: '/products/custom-polo-tshirts' },
  { label: 'Custom Polo T-Shirts', href: '/products/custom-polo-tshirt' },
];

export const product = {
  title: 'Printora Custom Polo T-Shirts',
  subtitle: 'Multi-location printed polos for teams, retail drops and branded uniforms.',
  rating: 4.7,
  reviewCount: 112,
  sku: 'PR-POLO-204',
  price: 'Rs. 570.00',
  priceCaption: 'Inclusive of all taxes',
  description:
    'Build polished branded polos with front, back and sleeve customisation, premium fabric feel and a guided design flow made for fast team ordering.',
  deliveryTitle: 'Delivery from 5-7 business days',
  deliveryBody:
    'Rush-ready support, artwork review within 24 hours and same-day dispatch guidance for approved corporate bulk orders.',
  colors: [
    { name: 'White', value: '#ffffff', label: 'White' },
    { name: 'Navy Blue', value: '#1d4ed8', label: 'Navy Blue' },
    { name: 'Sky Blue', value: '#7dd3fc', label: 'Sky Blue' },
    { name: 'Royal Blue', value: '#2563eb', label: 'Royal Blue' },
    { name: 'Black', value: '#111827', label: 'Black' },
    { name: 'Maroon', value: '#7f1d1d', label: 'Maroon' },
  ] as SwatchColor[],
  quantities: [1, 10, 25, 50, 100, 250],
  heroHighlights: [
    '220 GSM cotton-poly blend',
    'Front, back and sleeve print support',
    'Single piece and bulk order friendly',
  ],
};

export const galleryImages: GalleryImage[] = [
  {
    src: productPhotography.mensPolo,
    alt: 'Men wearing white branded polo shirts in an office setting',
  },
  {
    src: productPhotography.golfPolo,
    alt: 'White polo shirt with a clean premium fit for custom branding',
  },
  {
    src: productPhotography.womensPolo,
    alt: 'Woman wearing a polo shirt suitable for custom team apparel',
  },
  {
    src: productPhotography.corporatePolo,
    alt: 'Corporate polo shirt photography for ecommerce catalog display',
  },
];

export const detailTabs: DetailTab[] = [
  {
    id: 'features',
    label: 'Features',
    intro: 'A flexible polo program designed for business uniforms, campus teams and promotional merchandising.',
    bullets: [
      'Multiple branding zones across chest, back and sleeves',
      'Smooth full-color print finish with sharp logo reproduction',
      'Low minimums for trials, scalable workflow for repeat bulk orders',
      'Artwork assistance and pre-production proofing by the Printora team',
    ],
  },
  {
    id: 'specifications',
    label: 'Specifications',
    intro: 'Product specs are organized for quick comparison and sourcing confidence.',
    details: [
      { label: 'Fabric', value: '220 GSM, 50% cotton and 50% polyester blend' },
      { label: 'Fit', value: 'Regular fit with ribbed collar and clean placket finish' },
      { label: 'Print method', value: 'Digital heat transfer with vibrant color output' },
      { label: 'Decoration zones', value: 'Front chest, full back and sleeve placement' },
      { label: 'Minimum order', value: '1 unit' },
      { label: 'Care', value: 'Wash inside out in cold water and avoid ironing over print' },
    ],
  },
  {
    id: 'sizes',
    label: 'Sizes',
    intro: 'Choose from a standard unisex size run suitable for staff uniforms and event wear.',
    details: [
      { label: 'S', value: 'Chest 38 in / Length 26 in' },
      { label: 'M', value: 'Chest 40 in / Length 27 in' },
      { label: 'L', value: 'Chest 42 in / Length 28 in' },
      { label: 'XL', value: 'Chest 44 in / Length 29 in' },
      { label: 'XXL', value: 'Chest 46 in / Length 30 in' },
    ],
  },
  {
    id: 'faq',
    label: 'FAQ',
    intro: 'The most common ordering and production questions, all in one place.',
    faqs: [
      {
        question: 'Can I customise the front and back with different artwork?',
        answer:
          'Yes. You can upload separate assets for front and back placements during the design flow or after checkout with your order notes.',
      },
      {
        question: 'What file types should I upload?',
        answer:
          'Vector PDF, SVG and high-resolution PNG files work best. If needed, the Printora team can review and help prepare your artwork.',
      },
      {
        question: 'Is this suitable for bulk corporate orders?',
        answer:
          'Yes. The product is set up for one-off orders and larger team orders, with bulk coordination support available from Printora.',
      },
      {
        question: 'Can I order a sample first?',
        answer:
          'You can place a single-piece order to test fit, fabric feel and print quality before moving into a larger run.',
      },
    ],
  },
];

export const detailedInfo: InfoBlock[] = [
  {
    title: 'Built for everyday brand visibility',
    body:
      'Printora polos are designed to bridge the gap between promotional apparel and premium teamwear. The silhouette stays clean enough for office, retail and event use, while the fabric blend gives structure for repeated wear.',
  },
  {
    title: 'A smoother customization workflow',
    body:
      'Instead of forcing buyers through a dense product sheet, Printora keeps the flow simple: pick a color, confirm quantity, upload artwork and start designing. That makes this page easier to use on both mobile and desktop without losing decision-making depth.',
  },
];

export const benefits: Benefit[] = [
  {
    title: 'Professional finish',
    description: 'Flat, vibrant prints keep logos legible and polished across team uniforms and brand activations.',
  },
  {
    title: 'Flexible order sizes',
    description: 'Place a one-piece test order or scale to larger team rollouts without changing the ordering experience.',
  },
  {
    title: 'Brand-safe support',
    description: 'Artwork is reviewed before production so placement, clarity and print readiness are checked early.',
  },
];

export const orderingSteps: OrderingStep[] = [
  {
    title: 'Pick your polo color',
    description: 'Start by choosing the base color that best matches your team branding or campaign palette.',
  },
  {
    title: 'Set your quantity',
    description: 'Choose a quantity tier for a quick estimate, from one sample piece to a larger production batch.',
  },
  {
    title: 'Upload artwork',
    description: 'Send your logo, text or campaign graphic so we can place it across the supported print zones.',
  },
  {
    title: 'Review and launch',
    description: 'Approve the layout and move into production with a clear preview-led ordering flow.',
  },
];

export const deliveryPoints: DeliveryPoint[] = [
  {
    title: 'Standard production timeline',
    description: 'Most orders move from artwork approval to dispatch within 5 to 7 business days.',
  },
  {
    title: 'Artwork proofing included',
    description: 'Printora reviews uploaded files and shares guidance before production where required.',
  },
  {
    title: 'Bulk coordination available',
    description: 'Larger team orders can be supported with rollout planning, repeat-order assistance and manual coordination.',
  },
];

export const countryOfOrigin = {
  label: 'Country of origin',
  value: 'India',
  description:
    'Printora customizes this product in India. Raw materials and intermediate components may vary by batch depending on sourcing availability.',
};

export const relatedProducts: ProductCard[] = [
  {
    id: 'rel-01',
    title: "Men's Polo T-Shirts",
    price: 'Rs. 640.00 - Rs. 760.00',
    imageUrl: productPhotography.mensPolo,
    subtitle: 'Min. 10 units',
  },
  {
    id: 'rel-02',
    title: "Women's Polo T-Shirts",
    price: 'Rs. 710.00 - Rs. 840.00',
    imageUrl: productPhotography.womensPolo,
    subtitle: 'Min. 6 units',
  },
  {
    id: 'rel-03',
    title: 'Corporate Polo Shirts',
    price: 'Rs. 590.00 - Rs. 690.00',
    imageUrl: productPhotography.corporatePolo,
    subtitle: 'Min. 12 units',
  },
  {
    id: 'rel-04',
    title: 'Embroidered Polos',
    price: 'Rs. 620.00 - Rs. 735.00',
    imageUrl: productPhotography.golfPolo,
    subtitle: 'Min. 8 units',
  },
  {
    id: 'rel-05',
    title: 'Performance Workwear Polos',
    price: 'Rs. 680.00 - Rs. 790.00',
    imageUrl: productPhotography.mensPolo,
    subtitle: 'Min. 15 units',
  },
  {
    id: 'rel-06',
    title: 'Premium Team Polos',
    price: 'Rs. 699.00 - Rs. 845.00',
    imageUrl: productPhotography.corporatePolo,
    subtitle: 'Min. 20 units',
  },
];

export const frequentlyBoughtTogether: BundleItem[] = [
  {
    id: 'bundle-01',
    title: 'Printed Caps',
    price: 'Rs. 299.00',
    imageUrl: productPhotography.cap,
    subtitle: '1 unit minimum',
  },
  {
    id: 'bundle-02',
    title: 'Promotional Merchandise',
    price: 'Rs. 1,199.00',
    imageUrl: productPhotography.merchandise,
    subtitle: '5 unit minimum',
  },
  {
    id: 'bundle-03',
    title: 'Logo Tote Bags',
    price: 'Rs. 349.00',
    imageUrl: productPhotography.toteBag,
    subtitle: '10 unit minimum',
  },
  {
    id: 'bundle-04',
    title: 'Aprons',
    price: 'Rs. 189.00',
    imageUrl: productPhotography.apron,
    subtitle: '25 unit minimum',
  },
  {
    id: 'bundle-05',
    title: 'Branded Tote Bags',
    price: 'Rs. 259.00',
    imageUrl: productPhotography.toteBag,
    subtitle: '12 unit minimum',
  },
  {
    id: 'bundle-06',
    title: 'Promo Cap Sets',
    price: 'Rs. 145.00',
    imageUrl: productPhotography.cap,
    subtitle: '20 unit minimum',
  },
];

export const reviewSummary = {
  average: 4.7,
  total: 112,
  distribution: [
    { rating: 5, count: 76 },
    { rating: 4, count: 24 },
    { rating: 3, count: 7 },
    { rating: 2, count: 3 },
    { rating: 1, count: 2 },
  ],
  fit: {
    Loose: 16,
    'Just Right': 78,
    Tight: 18,
  },
};

export const reviews: Review[] = [
  {
    id: 'rev-01',
    name: 'Shreya M.',
    rating: 5,
    title: 'Excellent finish for our conference team',
    body:
      'The print looked crisp on both front and back, and the fabric felt more structured than typical promo polos. The proofing support made approval easy.',
    date: '30 May 2026',
    fit: 'Just Right',
    verified: true,
  },
  {
    id: 'rev-02',
    name: 'Amit K.',
    rating: 4,
    title: 'Strong value for a medium-sized office order',
    body:
      'We ordered for a 40-person sales team. Delivery was smooth and color consistency across units was solid. I would like even more sleeve placement options.',
    date: '22 May 2026',
    fit: 'Just Right',
    verified: true,
  },
  {
    id: 'rev-03',
    name: 'Priya D.',
    rating: 5,
    title: 'Clean brand presentation',
    body:
      'These worked well for client-facing staff because the polos looked neat without feeling overly promotional. The royal blue option is especially strong.',
    date: '14 May 2026',
    fit: 'Loose',
    verified: true,
  },
  {
    id: 'rev-04',
    name: 'Rahul S.',
    rating: 3,
    title: 'Good print, size up if you prefer a roomier fit',
    body:
      'The back print quality was very good, but I would suggest checking the size chart closely if your team prefers a slightly relaxed fit.',
    date: '2 May 2026',
    fit: 'Tight',
    verified: false,
  },
];
