export type GenderLine = 'mujer' | 'hombre';

export type ProductCategory =
  | 'Tops deportivos'
  | 'Leggings'
  | 'Shorts'
  | 'Polos deportivos'
  | 'Pantalones deportivos'
  | 'Conjuntos'
  | 'Casacas'
  | 'Prendas de entrenamiento';

export type Discipline =
  | 'Running'
  | 'Gimnasio'
  | 'Entrenamiento funcional'
  | 'Pilates'
  | 'Actividades al aire libre';

export type SizeOption = 'XS' | 'S' | 'M' | 'L' | 'XL';

export type AvailabilityStatus = 'disponible' | 'pocas_unidades' | 'agotado';

export interface ColorVariant {
  name: string;
  hex: string;
}

export interface ProductGalleryImage {
  url: string;
  alt: string;
  positionClass?: string;
  caption: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  gender: GenderLine;
  category: ProductCategory;
  disciplines: Discipline[];
  price: number;
  compareAtPrice?: number;
  description: string;
  benefits: string[];
  material: string;
  careInstructions: string;
  usageRecommendations: string;
  sizes: SizeOption[];
  colors: ColorVariant[];
  availability: AvailabilityStatus;
  featured: boolean;
  isNew: boolean;
  isOnSale: boolean;
  isDemoExample: boolean;
  gallery: ProductGalleryImage[];
}

export interface CartItem {
  key: string; // productId + size + color
  productId: string;
  name: string;
  gender: GenderLine;
  price: number;
  size: SizeOption;
  color: string;
  colorHex: string;
  quantity: number;
  imageUrl: string;
  imagePositionClass?: string;
}

export interface StoreConfig {
  whatsappNumber: string; // Digits with country code e.g. 51999999999, empty by default (no invented number)
  corporateEmail: string;
  storeAddress: string;
  businessHours: string;
  instagramHandle: string;
  facebookHandle: string;
  tiktokHandle: string;
  firstPurchasePromoEnabled: boolean;
  firstPurchasePromoPercent: number;
  firstPurchasePromoCode: string;
  deliveryOptionsConfigured: boolean;
}

export type RoutePage =
  | 'inicio'
  | 'catalogo'
  | 'producto'
  | 'disciplinas'
  | 'blog'
  | 'nosotros'
  | 'contacto'
  | 'pedido';

export interface CatalogFilters {
  search: string;
  gender: 'todos' | GenderLine;
  category: 'todas' | ProductCategory;
  discipline: 'todas' | Discipline;
  size: 'todas' | SizeOption;
  color: 'todos' | string;
  maxPrice: number;
  onlyNew: boolean;
  onlySale: boolean;
  sortBy: 'destacados' | 'novedades' | 'precio_asc' | 'precio_desc';
}

export interface GuideArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  sections: {
    heading: string;
    body: string;
  }[];
  recommendedDiscipline: Discipline;
  imageUrl: string;
  imagePositionClass?: string;
}
