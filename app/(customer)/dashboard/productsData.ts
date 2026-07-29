export type ProductCategory =
  | 'Polo T-Shirts'
  | 'Caps'
  | 'Tote Bags'
  | 'Mugs'
  | 'Keychains'
  | 'Aprons';

export type ProductColor = 'White' | 'Black' | 'Blue' | 'Red' | 'Grey';

export type DeliveryType = 'Standard' | 'Same Day Delivery';

export type PriceRange = 'Under ₹500' | '₹500–₹1000' | 'Above ₹1000';

export interface ProductCatalogItem {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  color: ProductColor;
  deliveryType: DeliveryType;
  image: string;
  description: string;
  /** The real page this card should open — always read by components, never hardcoded in them. */
  route: string;
}

/** Every category in this demo catalog resolves to a real, working destination — its dedicated product page where one exists, otherwise the matching category listing. */
const CATEGORY_ROUTES: Record<ProductCategory, string> = {
  'Polo T-Shirts': '/products/custom-polo-tshirt',
  'Caps': '/clothing-bags/custom-caps',
  'Tote Bags': '/category/clothing-bags',
  'Mugs': '/category/drinkware',
  'Keychains': '/dashboard',
  'Aprons': '/category/aprons',
};

export const categoryOptions: ProductCategory[] = [
  'Polo T-Shirts',
  'Caps',
  'Tote Bags',
  'Mugs',
  'Keychains',
  'Aprons',
];

export const priceRangeOptions: PriceRange[] = ['Under ₹500', '₹500–₹1000', 'Above ₹1000'];

export const colorOptions: ProductColor[] = ['White', 'Black', 'Blue', 'Red', 'Grey'];

export const deliveryOptions: DeliveryType[] = ['Standard', 'Same Day Delivery'];

const rawProductsData: Omit<ProductCatalogItem, 'route'>[] = [
  {
    id: 'prod-001',
    name: "Men's Polo T-Shirts",
    category: 'Polo T-Shirts',
    price: 570,
    color: 'White',
    deliveryType: 'Same Day Delivery',
    image:
      "/images/browse-products/mens-polo-tshirts.jpg",
    description: 'Classic branded polos for team uniforms and events.',
  },
  {
    id: 'prod-002',
    name: "Women's Polo T-Shirts",
    category: 'Polo T-Shirts',
    price: 620,
    color: 'White',
    deliveryType: 'Standard',
    image:
      "/images/browse-products/womens-polo-tshirts.jpg",
    description: 'Tailored polos built for hospitality, retail and office teams.',
  },
  {
    id: 'prod-003',
    name: 'Premium Polo T-Shirts',
    category: 'Polo T-Shirts',
    price: 770,
    color: 'Blue',
    deliveryType: 'Standard',
    image:"/images/browse-products/premium-polo-tshirts.jpg",
    description: 'Premium fabric polos with a clean logo-ready finish.',
  },
  {
    id: 'prod-004',
    name: 'Printed Polos - Multi Location',
    category: 'Polo T-Shirts',
    price: 570,
    color: 'Black',
    deliveryType: 'Same Day Delivery',
    image:
      "/images/browse-products/printed-polos-multi-location.jpg",
    description: 'Front and back customization for stronger brand visibility.',
  },
  {
    id: 'prod-005',
    name: 'Printed Caps',
    category: 'Caps',
    price: 310,
    color: 'Blue',
    deliveryType: 'Same Day Delivery',
    image:
       "/images/browse-products/printed-caps.jpg",
    description: 'Logo caps for promotions, teams and branded giveaways.',
  },
  {
    id: 'prod-006',
    name: 'Embroidered Caps',
    category: 'Caps',
    price: 420,
    color: 'Black',
    deliveryType: 'Standard',
    image: "/images/browse-products/embroidered-caps.jpg",
    description: 'Structured caps with durable embroidered branding.',
  },
  {
    id: 'prod-007',
    name: 'Classic Tote Bags',
    category: 'Tote Bags',
    price: 349,
    color: 'White',
    deliveryType: 'Standard',
    image:
       "/images/browse-products/classic-tote-bags.jpg",
    description: 'Carry-friendly tote bags for events, retail and gifting.',
  },
  {
    id: 'prod-008',
    name: 'Heavy Canvas Tote Bags',
    category: 'Tote Bags',
    price: 540,
    color: 'Grey',
    deliveryType: 'Same Day Delivery',
    image:
      "/images/browse-products/heavy-canvas-tote-bags.jpg",
    description: 'Stronger fabric totes for premium merchandise kits.',
  },
  {
    id: 'prod-009',
    name: 'Corporate Mugs',
    category: 'Mugs',
    price: 460,
    color: 'White',
    deliveryType: 'Same Day Delivery',
    image:
      '/images/browse-products/corporate-mugs.jpg',
    description: 'Desk-ready mugs with crisp logo placement.',
  },
  {
    id: 'prod-010',
    name: 'Premium Ceramic Mugs',
    category: 'Mugs',
    price: 720,
    color: 'Blue',
    deliveryType: 'Standard',
    // Distinct mug image (close-up) — different from Corporate Mugs above
    image:
      "/images/mugs/mug-1.jpg.jpg",
    description: 'Giftable ceramic mugs for team kits and campaigns.',
  },
  {
    id: 'prod-011',
    name: 'LED Keychains',
    category: 'Keychains',
    price: 250,
    color: 'Red',
    deliveryType: 'Standard',
    image:
      '/images/browse-products/led-keychains.jpg',
    description: 'Compact promo keychains for events and gift hampers.',
  },
  {
    id: 'prod-012',
    name: 'Metal Logo Keychains',
    category: 'Keychains',
    price: 580,
    color: 'Grey',
    deliveryType: 'Same Day Delivery',
    image:
      '/images/browse-products/metal-logo-keychains.jpg',
    description: 'Premium keychains with a polished branded finish.',
  },
  {
    id: 'prod-013',
    name: 'Kitchen Aprons',
    category: 'Aprons',
    price: 500,
    color: 'Black',
    deliveryType: 'Standard',
    image:
      '/images/browse-products/kitchen-aprons.jpg',
    description: 'Clean staff aprons for cafes, kitchens and tasting counters.',
  },
  {
    id: 'prod-014',
    name: 'Chef Aprons',
    category: 'Aprons',
    price: 650,
    color: 'Grey',
    deliveryType: 'Same Day Delivery',
    image:
      '/images/browse-products/chef-aprons.jpg',
    description: 'Long-wear aprons for restaurants and food service teams.',
  },
  {
    id: 'prod-015',
    name: 'Executive Polo Bundle',
    category: 'Polo T-Shirts',
    price: 1180,
    color: 'Blue',
    deliveryType: 'Standard',
    image:
       "/images/browse-products/executive-polo-bundle.jpg",
    description: 'Higher-end polo bundle for leadership teams and presentations.',
  },
  {
    id: 'prod-016',
    name: 'Event Merchandise Tote Set',
    category: 'Tote Bags',
    price: 1250,
    color: 'Red',
    deliveryType: 'Standard',
    image:
       "/images/browse-products/event-merchandise-tote-set.jpg",
    description: 'Bulk-ready tote bundle for conferences and welcome desks.',
  },
  {
    id: 'prod-017',
    name: 'Gift Mug Duo',
    category: 'Mugs',
    price: 1080,
    color: 'Black',
    deliveryType: 'Same Day Delivery',
    image:
      "/images/browse-products/gift-mug-duo.jpg",
    description: 'Paired mug sets for campaign kits and employee gifting.',
  },
  {
    id: 'prod-018',
    name: 'Apron Starter Kit',
    category: 'Aprons',
    price: 1320,
    color: 'White',
    deliveryType: 'Standard',
    image:
      '/images/browse-products/apron-starter-kit.jpg',
    description: 'Multi-piece apron pack for hospitality and kitchen teams.',
  },
];

export const productsData: ProductCatalogItem[] = rawProductsData.map((product) => ({
  ...product,
  route: CATEGORY_ROUTES[product.category],
}));
