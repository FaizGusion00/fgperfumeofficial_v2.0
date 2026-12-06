export type FragranceCategory = 'Masculine' | 'Feminine' | 'Unisex';

export interface ScentNotes {
  top: string[];
  heart: string[];
  base: string[];
  isVerified: boolean;
}

export interface ProductVariant {
  size: string; // "30ml Extrait de Parfum"
  priceMYR: number; // Promo price: 49.90
  originalPriceMYR?: number; // Standard price: 89.90
}

export interface FragranceProduct {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: FragranceCategory;
  collection: 'Signature Duo';
  tagline: string;
  description: string;
  olfactiveFamily: string;
  pricePlaceholderText: string;
  defaultPriceMYR: number;
  originalPriceMYR?: number;
  promoLabel?: string;
  promoEndDate?: string;
  variants: ProductVariant[];
  notes: ScentNotes;
  atmosphereTone: {
    accent: string;
    border: string;
    gradient: string;
    tagBg: string;
    textAccent: string;
  };
  imagePlaceholder: {
    silhouetteType: 'masculine-angular' | 'feminine-curved' | 'unisex-pillar';
    bottleColor: string;
    labelColor: string;
    accentLight: string;
  };
  customImageUrl?: string | null;
}

export interface BrandConfig {
  brandName: string;
  parentCompany: string;
  country: string;
  whatsappNumber: string;
  officialEmail: string;
  instagramHandle: string;
  logoUrl?: string | null;
}

export interface CartItem {
  productId: string;
  productName: string;
  category: FragranceCategory;
  size: string;
  quantity: number;
  unitPriceMYR: number;
  originalPriceMYR?: number;
}
