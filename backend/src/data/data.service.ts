import { Injectable } from '@nestjs/common';
import * as rawData from './store-data.json';
import * as rawTranslations from './translations.json';
import { Product, Section, StoreData, SubCategory } from './data.types';

export const LANGS = ['uk', 'en', 'ru', 'pl'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'uk';

type Localized = Record<Lang, string>;
interface Translations {
  sections: Record<string, Localized>;
  categories: Record<string, Localized>;
  products: Record<string, { name: Localized; description?: Localized }>;
}

const SECTION_ICONS: Record<string, string> = {
  frozen: '❄️',
  'meat-products': '🥩',
  groats: '🌾',
  'fish-products': '🐟',
  snacks: '🥨',
  sauce: '🥫',
  'milk-products': '🥛',
  beverages: '🥤',
  preserves: '🫙',
  soup: '🍜',
  'dried-fruit-seeds': '🌰',
  'hot-drinks': '☕',
  sweets: '🍰',
  candy: '🍬',
  'baking-ingredients': '🧁',
  bread: '🍞',
  'svizhi-ovovhi': '🥕',
  'non-food': '🧴',
};

export interface CatalogView {
  sections: Section[];
  categories: SubCategory[];
  products: Product[];
}

/** Product plus a lowercase string with its name in every language — used for search. */
export type IndexedProduct = Product & { searchText: string };

@Injectable()
export class DataService {
  readonly data: StoreData;
  private readonly tr: Translations;
  private readonly cache = new Map<Lang, CatalogView>();
  private readonly searchIndex: Map<number, string>;

  constructor() {
    this.data = ((rawData as any).default ?? rawData) as StoreData;
    this.tr = ((rawTranslations as any).default ?? rawTranslations) as Translations;

    // One search string per product containing the original name + all translations.
    this.searchIndex = new Map(
      this.data.products.map((p) => {
        const t = this.tr.products[p.slug];
        const parts = [p.name, p.description, ...(t ? Object.values(t.name) : []), ...(t?.description ? Object.values(t.description) : [])];
        return [p.id, parts.join(' \n ').toLowerCase()];
      }),
    );
  }

  static parseLang(value?: string): Lang {
    return (LANGS as readonly string[]).includes(value ?? '') ? (value as Lang) : DEFAULT_LANG;
  }

  /** Catalog with names/descriptions in the requested language (falls back to the scraped original). */
  view(lang: Lang): CatalogView {
    const cached = this.cache.get(lang);
    if (cached) return cached;

    const { sections, categories, products } = this.data;
    const view: CatalogView = {
      sections: sections.map((s) => ({
        ...s,
        name: this.tr.sections[s.slug]?.[lang] || s.name,
        originalName: s.name,
        icon: SECTION_ICONS[s.slug] ?? '🛒',
      })),
      categories: categories.map((c) => ({ ...c, name: this.tr.categories[c.slug]?.[lang] || c.name })),
      products: products.map((p) => {
        const t = this.tr.products[p.slug];
        return {
          ...p,
          name: t?.name[lang] || p.name,
          description: (p.description && t?.description?.[lang]) || p.description,
        };
      }),
    };
    this.cache.set(lang, view);
    return view;
  }

  matches(productId: number, term: string) {
    return this.searchIndex.get(productId)?.includes(term) ?? false;
  }
}
