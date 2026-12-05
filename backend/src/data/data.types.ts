export interface WorkHours {
  day: string;
  open: boolean;
  from: string;
  till: string;
}

export interface StoreInfo {
  name: string;
  type: string;
  description: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  coordinates: { lat: number; lng: number } | null;
  socials: { facebook: string; instagram: string; google: string };
  currency: string;
  workHours: WorkHours[];
  paymentMethods: string[];
  images: { logo: string; banner: string; bannerMobile: string };
  sourceUrl: string;
}

export interface Section {
  id: number;
  name: string;
  /** Name as on the source site (English), only on localized views. */
  originalName?: string;
  icon?: string;
  slug: string;
  description: string;
  image: string;
}

export interface SubCategory {
  id: number;
  sectionId: number;
  name: string;
  slug: string;
  description: string;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  weight: string;
  image: string;
  thumbnail: string;
  sectionId: number;
  categoryId: number | null;
  available: boolean;
}

export interface StoreData {
  scrapedAt: string;
  store: StoreInfo;
  sections: Section[];
  categories: SubCategory[];
  products: Product[];
}
