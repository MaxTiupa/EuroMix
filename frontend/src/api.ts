// Production build (Vercel) talks to the backend on the same domain under /api.
export const API_URL =
  process.env.REACT_APP_API_URL || (process.env.NODE_ENV === 'production' ? '/api' : 'http://localhost:3000');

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

export interface SubCategory {
  id: number;
  sectionId: number;
  name: string;
  slug: string;
  productCount: number;
}

export interface Section {
  id: number;
  name: string;
  originalName?: string;
  icon: string;
  slug: string;
  image: string;
  productCount: number;
  subcategories: SubCategory[];
}

export interface ProductDetails extends Product {
  section: Section | null;
  category: SubCategory | null;
  related: Product[];
}

export interface ProductList {
  items: Product[];
  total: number;
  skip: number;
  take: number;
  priceRange: { min: number; max: number };
}

export interface StoreInfo {
  name: string;
  type: string;
  phone: string;
  email: string;
  address: string;
  coordinates: { lat: number; lng: number } | null;
  socials: { facebook: string; instagram: string; google: string };
  currency: string;
  workHours: { day: string; open: boolean; from: string; till: string }[];
  paymentMethods: string[];
  images: { logo: string; banner: string; bannerMobile: string };
}

async function get<T>(path: string): Promise<T> {
  const res = await fetch(API_URL + path);
  if (!res.ok) throw new Error(res.status === 404 ? '404' : `HTTP ${res.status}`);
  return res.json();
}

export const api = {
  store: () => get<StoreInfo>('/store'),
  sections: (lang: string) => get<Section[]>(`/categories?lang=${lang}`),
  section: (slug: string, lang: string) => get<Section>(`/categories/${encodeURIComponent(slug)}?lang=${lang}`),
  product: (id: string | number, lang: string) => get<ProductDetails>(`/products/${id}?lang=${lang}`),
  products: (params: Record<string, string | number | undefined>) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => v !== undefined && v !== '' && qs.set(k, String(v)));
    return get<ProductList>(`/products?${qs}`);
  },
};
