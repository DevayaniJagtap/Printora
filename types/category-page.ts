/* ─────────────────────────────────────────────────────────────
   Universal Category Page — TypeScript types
   One schema covers every product category page.
───────────────────────────────────────────────────────────── */

export interface BreadcrumbItem {
  id: string;
  label: string;
  href: string;
}

/* ── Hero ─────────────────────────────────────────────────── */

export interface HeroTrustBadge {
  id: string;
  icon: string;   // lucide icon name e.g. "Star", "Truck", "Shield"
  text: string;
}

export interface HeroStat {
  id: string;
  value: string;
  label: string;
}

export interface HeroData {
  badgeText?: string;
  title: string;
  titleHighlight?: string;  // portion rendered in gradient
  titleSuffix?: string;     // text after the highlighted portion
  description: string;
  image: string;
  imageAlt: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  trustBadges?: HeroTrustBadge[];
  stats?: HeroStat[];
}

/* ── Sidebar ──────────────────────────────────────────────── */

export interface SidebarLink {
  id: string;
  label: string;
  href: string;
}

export interface SidebarSection {
  id: string;
  title: string;
  items: SidebarLink[];
}

/* ── Filters ──────────────────────────────────────────────── */

export interface FilterOption {
  id: string;
  label: string;
  value: string;     // must match product.attributes[filter.key] exactly
  count?: number;
}

export interface FilterDefinition {
  id: string;
  key: string;       // maps to product.attributes[key], or "priceRange" special case
  label: string;
  type: 'checkbox' | 'radio' | 'size';
  options: FilterOption[];
}

export type ActiveFilters = Record<string, string[]>;

/* ── Products ─────────────────────────────────────────────── */

export interface ProductColor {
  id: string;
  name: string;
  value: string;   // hex color
}

// All filterable fields live here; values must match filter option values exactly.
// Strings for single-value attributes; string[] for multi-value (e.g. sizes, printing methods).
export type ProductAttributes = Record<string, string | string[]>;

export interface ProductCustomization {
  enabled: boolean;
  sizes?: string[];
  orientations?: string[];
  sides?: string[];
  quantities?: number[];
  finishes?: string[];
  foldTypes?: string[];
  paperStocks?: string[];
  materials?: string[];
  mountingTypes?: string[];
  standTypes?: string[];
  technologies?: string[];
  placements?: string[];
  // Fixed (non-selectable) decoration technology — shown as an info badge,
  // used when a product line is inherently single-technique (e.g. an
  // "Embroidered Shirt" is always embroidered, not a user choice).
  technologyLabel?: string;
  // Zone-specific colour pickers for fully custom, contrast-colour apparel
  // (body/sleeve/collar), rendered instead of the single generic swatch set.
  bodyColors?: ProductColor[];
  sleeveColors?: ProductColor[];
  collarColors?: ProductColor[];
  // Overrides the default "Colour" heading on the single generic swatch set
  // (product.colors) — e.g. "Canopy Colour" for umbrellas.
  colorLabel?: string;
  // Jersey-style personalization — distinct from allowText's generic
  // Name/Company card fields, with its own section and labels.
  allowPlayerNameNumber?: boolean;
  allowText?: boolean;
  // Overrides the default "Personalize Your Card" heading when allowText is
  // set on a non-card product (e.g. "Engrave Your Trophy").
  personalizeSectionTitle?: string;
  allowLogoUpload?: boolean;
  allowImageUpload?: boolean;
  allowBackgroundColor?: boolean;
  // Generic, fully data-driven option groups for concepts that don't map to
  // one of the named fields above (Occasion, Cover Type, Binding Style, ...).
  // Rendered with the same OptionField control as the named fields.
  optionGroups?: OptionGroupDef[];
  // Pairs of values (from different option groups, named or generic) that
  // cannot be selected together — the incompatible value is disabled rather
  // than allowing an invalid combination.
  incompatiblePairs?: Array<[string, string]>;
}

export interface OptionGroupDef {
  key: string;
  label: string;
  values: string[];
}

export interface CategoryProduct {
  id: string;
  slug?: string;
  name: string;
  subtitle?: string;
  description?: string;
  imageUrl: string;
  imageAlt?: string;
  price: number;
  originalPrice?: number;
  currency: string;
  rating: number;
  reviewCount: number;
  badge?: string | null;
  inStock: boolean;
  colors?: ProductColor[];
  attributes: ProductAttributes;
  customization?: ProductCustomization;
  reviewDataSource?: 'demo' | 'verified';
  /** Admin enable/disable toggle. Missing (legacy products) counts as active. */
  active?: boolean;
  /** Units sold — drives the homepage "Most Popular Products" ranking. */
  soldCount?: number;
  /** Drives the homepage "Trending Products" (newest-first) ranking. */
  createdAt?: string | Date;
}

/* ── Description / SEO ────────────────────────────────────── */

export interface DescriptionSection {
  title: string;
  paragraphs: string[];
}

export interface SEOSection {
  id: string;
  heading: string;
  body: string;
}

/* ── Available Options display ────────────────────────────── */

export interface AvailableSize { id: string; label: string; value: string }
export interface AvailableColor { id: string; name: string; value: string }

export interface AvailableOptions {
  sizes?: AvailableSize[];
  colors?: AvailableColor[];
}

/* ── Features / Why Choose ────────────────────────────────── */

export interface FeatureItem {
  id: string;
  icon: string;   // lucide icon name
  title: string;
  body: string;
  accent: string; // hex
  bg: string;     // hex
}

export interface FeaturesSection {
  title: string;
  subtitle?: string;
  items: FeatureItem[];
}

/* ── Printing Methods ─────────────────────────────────────── */

export interface PrintingMethod {
  id: string;
  label: string;
  tagline: string;
  description: string;
  bestFor: string[];
  specs: string[];
  image: string;
  accent: string;
  bg: string;
}

export interface PrintingMethodsSection {
  title: string;
  subtitle?: string;
  methods: PrintingMethod[];
}

/* ── Colour Palette ───────────────────────────────────────── */

export interface PaletteColor {
  id: string;
  name: string;
  hex: string;
  hasBorder?: boolean;
}

export interface ColorPaletteSection {
  title: string;
  subtitle?: string;
  note?: string;
  colors: PaletteColor[];
}

/* ── Size Guide ───────────────────────────────────────────── */

export interface SizeRow {
  size: string;
  chest: string;
  shoulder: string;
  length: string;
  sleeve: string;
}

export interface SizeGuideSection {
  title: string;
  subtitle?: string;
  tips?: string[];
  mens?: SizeRow[];
  womens?: SizeRow[];
}

/* ── Testimonials ─────────────────────────────────────────── */

export interface TestimonialItem {
  id: string;
  name: string;
  company: string;
  role: string;
  rating: number;
  review: string;
  imageUrl: string;
  date: string;
  orderQty: number;
}

export interface TestimonialsSection {
  title: string;
  subtitle?: string;
  stats?: Array<{ id: string; value: string; label: string }>;
  items: TestimonialItem[];
}

/* ── Business Collections ─────────────────────────────────── */

export interface BusinessCollectionItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  badge: string;
  accent: string;
  bg: string;
  href: string;
}

export interface BusinessCollectionsSection {
  title: string;
  subtitle?: string;
  items: BusinessCollectionItem[];
}

/* ── Brand Slider ─────────────────────────────────────────── */

export interface BrandSliderData {
  label: string;
  brands: string[];
}

/* ── CTA / How It Works ───────────────────────────────────── */

export interface CTAStep {
  id: string;
  step: string;
  title: string;
  body: string;
}

export interface CTASectionData {
  title: string;
  subtitle?: string;
  steps: CTAStep[];
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  tertiaryCta?: { label: string; href: string };
}

/* ── FAQ ──────────────────────────────────────────────────── */

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

/* ── Review Summary ───────────────────────────────────────── */

export interface ReviewSummary {
  label: string;
  count: number;
  averageRating: number;
  reviewDataSource?: 'demo' | 'verified';
}

/* ── Root category object ─────────────────────────────────── */

export interface CategoryPageData {
  id: string;
  slug: string;
  categoryType: string;

  meta: {
    title: string;
    description: string;
  };

  breadcrumb: BreadcrumbItem[];
  hero: HeroData;
  reviewSummary?: ReviewSummary;

  // Optional sidebar with quick links
  sidebarSections?: SidebarSection[];

  // Core catalog (always required)
  filters: FilterDefinition[];
  products: CategoryProduct[];

  // Optional content sections (render only when present)
  descriptionSection?: DescriptionSection;
  availableOptions?: AvailableOptions;
  features?: FeaturesSection;
  businessCollections?: BusinessCollectionsSection;
  printingMethods?: PrintingMethodsSection;
  colorPalette?: ColorPaletteSection;
  sizeGuide?: SizeGuideSection;
  testimonials?: TestimonialsSection;
  brandSlider?: BrandSliderData;
  faqs: FAQItem[];
  cta?: CTASectionData;
  seoSections?: SEOSection[];
}

export interface ProductPages {
  categories: CategoryPageData[];
}
