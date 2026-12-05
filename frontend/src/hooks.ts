import { useEffect, useState } from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { api, Product, Section, StoreInfo } from './api';
import { DICTS, Lang } from './i18n';

/** Small data-fetching hook: re-runs when `deps` change. */
export function useFetch<T>(fn: () => Promise<T>, deps: unknown[]) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fn()
      .then((d) => {
        if (!cancelled) setData(d);
      })
      .catch((e) => {
        if (!cancelled) setError(e.message || 'Error');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, error, loading };
}

/** Sections + store info are needed on every page — load once and share. */
interface AppData {
  sections: Section[];
  store: StoreInfo | null;
  /** Language the sections were loaded in. */
  lang: Lang | null;
  error: string | null;
  load: (lang: Lang) => void;
}

export const useAppData = create<AppData>((set, get) => ({
  sections: [],
  store: null,
  lang: null,
  error: null,
  load: (lang) => {
    if (get().lang === lang) return;
    set({ lang });
    Promise.all([api.sections(lang), get().store ?? api.store()])
      .then(([sections, store]) => {
        if (get().lang === lang) set({ sections, store, error: null });
      })
      .catch(() => set({ lang: null, error: DICTS[lang].serverError }));
  },
}));

export interface CartItem {
  product: Product;
  qty: number;
}

interface CartState {
  items: CartItem[];
  open: boolean;
  add: (p: Product) => void;
  setQty: (id: number, qty: number) => void;
  remove: (id: number) => void;
  clear: () => void;
  setOpen: (open: boolean) => void;
  /** Re-fetch product data (e.g. names after a language switch). */
  relocalize: (lang: Lang) => void;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      open: false,
      add: (product) =>
        set((s) => {
          const existing = s.items.find((i) => i.product.id === product.id);
          return {
            open: true,
            items: existing
              ? s.items.map((i) => (i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i))
              : [...s.items, { product, qty: 1 }],
          };
        }),
      setQty: (id, qty) =>
        set((s) => ({
          items: qty <= 0 ? s.items.filter((i) => i.product.id !== id) : s.items.map((i) => (i.product.id === id ? { ...i, qty } : i)),
        })),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.product.id !== id) })),
      clear: () => set({ items: [] }),
      setOpen: (open) => set({ open }),
      relocalize: (lang) => {
        const ids = get().items.map((i) => i.product.id);
        Promise.all(ids.map((id) => api.product(id, lang).catch(() => null))).then((fresh) =>
          set((s) => ({
            items: s.items.map((i) => {
              const f = fresh.find((p) => p?.id === i.product.id);
              if (!f) return i;
              const { section, category, related, ...product } = f;
              return { ...i, product };
            }),
          })),
        );
      },
    }),
    { name: 'euromix-cart', partialize: (s) => ({ items: s.items }) },
  ),
);

export const cartTotals = (items: CartItem[]) => ({
  count: items.reduce((n, i) => n + i.qty, 0),
  sum: items.reduce((n, i) => n + i.qty * i.product.price, 0),
});
