/* ─────────────────────────────────────────────────────────────
   Printora – Template Data Types
   Central type definitions for all 4 product page templates.
   ───────────────────────────────────────────────────────────── */

export type BreadcrumbItem = { label: string; href: string };
export type GalleryImage   = { src: string; alt: string };
export type CarouselItem   = { id: string; title: string; price: string; imageUrl: string; subtitle?: string };

export type ReviewItem = {
  id: string;
  name: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified: boolean;
  fit?: 'Loose' | 'Just Right' | 'Tight';
  response?: string;
};

export type ReviewSummary = {
  average: number;
  total: number;
  distribution: { rating: number; count: number }[];
  fit?: { Loose: number; 'Just Right': number; Tight: number };
};

export type FAQItem        = { q: string; a: string };
export type BenefitItem    = { title: string; description: string };
export type StepItem       = { title: string; description: string };
export type DeliveryPoint  = { title: string; description: string };
export type InfoBlock      = { title: string; body: string };
export type ColorSwatch    = { name: string; value: string; label: string };
export type DetailItem     = { label: string; value: string };
export type DetailFAQItem  = { question: string; answer: string };

export type DetailTab = {
  id: string;
  label: string;
  intro: string;
  bullets?: string[];
  details?: DetailItem[];
  faqs?: DetailFAQItem[];
};

export type CountryOfOrigin = { label: string; value: string; description: string };

// ── PrintingTemplate ─────────────────────────────────────────

export type MaterialOption = {
  key: string;
  label: string;
  description: string;
  surcharge: number;
  imageUrl: string;
  badge?: string;
};

export type FinishOption  = { key: string; label: string; description: string; imageUrl: string };
export type QuantityTier  = { qty: number; basePrice: number; perCard: number };
export type TemplateVariant = { colorName: string; color: string; image: string };
export type TemplateCard    = { id: string; name: string; variants: TemplateVariant[] };

export type PrintingInfoFeature = { heading: string; body: string };

export type PrintingInfoSection = {
  eyebrow: string;
  heading: string;
  description: string;
  features: PrintingInfoFeature[];
  promoImage: string;
};

export type PrintingProductData = {
  title: string;
  sku: string;
  rating: number;
  reviewCount: number;
  description: string;
  featureBullets: string[];
  deliveryTitle: string;
  deliveryBody: string;
  heroHighlights: string[];
};

export type PrintingTemplateData = {
  meta: { title: string; description: string };
  breadcrumbs: BreadcrumbItem[];
  gallery: GalleryImage[];
  product: PrintingProductData;
  materialOptions?: MaterialOption[];
  finishOptions?: FinishOption[];
  quantityTiers?: QuantityTier[];
  popularTemplates?: TemplateCard[];
  detailTabs?: DetailTab[];
  infoSection: PrintingInfoSection;
  relatedProducts: CarouselItem[];
  frequentlyBoughtTogether: CarouselItem[];
  reviewSummary: ReviewSummary;
  reviews: ReviewItem[];
  faqs: FAQItem[];
};

// ── ApparelTemplate ──────────────────────────────────────────

export type ApparelProductData = {
  title: string;
  subtitle: string;
  sku: string;
  rating: number;
  reviewCount: number;
  price: string;
  priceCaption: string;
  description: string;
  colors: ColorSwatch[];
  quantities: number[];
  deliveryTitle: string;
  deliveryBody: string;
  heroHighlights: string[];
};

export type ApparelTemplateData = {
  meta: { title: string; description: string };
  breadcrumbs: BreadcrumbItem[];
  gallery: GalleryImage[];
  product: ApparelProductData;
  subBannerText: string;
  detailTabs: DetailTab[];
  detailedInfo: InfoBlock[];
  benefits: BenefitItem[];
  orderingSteps: StepItem[];
  deliveryPoints: DeliveryPoint[];
  countryOfOrigin: CountryOfOrigin;
  relatedProducts: CarouselItem[];
  frequentlyBoughtTogether: CarouselItem[];
  reviewSummary: ReviewSummary;
  reviews: ReviewItem[];
};

// ── AccessoriesTemplate ──────────────────────────────────────

export type AccessoriesProductData = {
  title: string;
  sku: string;
  rating: number;
  reviewCount: number;
  price: string;
  priceCaption: string;
  description: string;
  colors: ColorSwatch[];
  quantities: number[];
  deliveryTitle: string;
  deliveryBody: string;
  heroHighlights: string[];
};

export type AccessoriesTemplateData = {
  meta: { title: string; description: string };
  breadcrumbs: BreadcrumbItem[];
  gallery: GalleryImage[];
  product: AccessoriesProductData;
  subBannerText: string;
  detailTabs?: DetailTab[];
  productInfoTitle: string;
  productInfoBullets: string[];
  productInfoParagraphs: string[];
  benefits: BenefitItem[];
  orderingSteps: StepItem[];
  deliveryPoints: DeliveryPoint[];
  deliveryGuidelines: string[];
  countryOfOrigin: CountryOfOrigin;
  relatedProducts: CarouselItem[];
  frequentlyBoughtTogether: CarouselItem[];
  reviewSummary: ReviewSummary;
  reviews: ReviewItem[];
  faqs: FAQItem[];
};

// ── PromoTemplate ────────────────────────────────────────────

export type PromoProductData = {
  title: string;
  sku: string;
  rating: number;
  reviewCount: number;
  price: string;
  priceCaption: string;
  description: string;
  colors?: ColorSwatch[];
  quantities: number[];
  deliveryTitle: string;
  deliveryBody: string;
  heroHighlights: string[];
};

export type PromoTemplateData = {
  meta: { title: string; description: string };
  breadcrumbs: BreadcrumbItem[];
  gallery: GalleryImage[];
  product: PromoProductData;
  subBannerText: string;
  productInfoTitle: string;
  productInfoBullets: string[];
  productInfoParagraphs: string[];
  benefits: BenefitItem[];
  orderingSteps: StepItem[];
  deliveryPoints: DeliveryPoint[];
  relatedProducts: CarouselItem[];
  frequentlyBoughtTogether: CarouselItem[];
  reviewSummary: ReviewSummary;
  reviews: ReviewItem[];
  faqs: FAQItem[];
};
