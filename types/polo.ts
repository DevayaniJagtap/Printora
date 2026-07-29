export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface PoloProduct {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  colors: ColorSwatch[];
  badge: 'Best Seller' | 'New' | 'Limited' | 'Sale' | null;
  category: string;
  fabric: string;
  sleeve: string;
  fit: string;
  brand: string;
  printingMethods: string[];
  sizes: string[];
  inStock: boolean;
}

export interface PoloCategory {
  id: string;
  label: string;
  count: number;
}

export interface PoloFaq {
  id: string;
  question: string;
  answer: string;
}

export interface PoloReview {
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

export interface FilterOption {
  id: string;
  label: string;
  count?: number;
}

export interface FilterGroup {
  id: string;
  label: string;
  type: 'checkbox' | 'radio' | 'size';
  options: FilterOption[];
}

export interface ActiveFilters {
  [groupId: string]: string[];
}
