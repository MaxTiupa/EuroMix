import { Injectable, NotFoundException } from '@nestjs/common';
import { DataService, Lang } from '../data/data.service';

export interface ProductQuery {
  lang: Lang;
  section?: string;
  category?: number;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
  skip: number;
  take: number;
}

@Injectable()
export class ProductsService {
  constructor(private readonly dataService: DataService) {}

  findAll(q: ProductQuery) {
    const { products, sections } = this.dataService.view(q.lang);
    let items = products;

    if (q.section) {
      const section = sections.find((s) => s.slug === q.section || String(s.id) === q.section);
      items = section ? items.filter((p) => p.sectionId === section.id) : [];
    }
    if (q.category) items = items.filter((p) => p.categoryId === q.category);
    if (q.search) {
      // Every word must match; each product is searchable in all languages at once.
      const words = q.search.toLowerCase().split(/\s+/).filter(Boolean);
      items = items.filter((p) => words.every((w) => this.dataService.matches(p.id, w)));
    }

    // Price bounds of the current selection (before price filter) — used by the price filter UI.
    const prices = items.map((p) => p.price);
    const priceRange = { min: prices.length ? Math.min(...prices) : 0, max: prices.length ? Math.max(...prices) : 0 };

    if (q.minPrice != null) items = items.filter((p) => p.price >= q.minPrice);
    if (q.maxPrice != null) items = items.filter((p) => p.price <= q.maxPrice);

    const collator = new Intl.Collator(q.lang);
    if (q.sort === 'price_asc') items = [...items].sort((a, b) => a.price - b.price);
    else if (q.sort === 'price_desc') items = [...items].sort((a, b) => b.price - a.price);
    else if (q.sort === 'name') items = [...items].sort((a, b) => collator.compare(a.name, b.name));

    return {
      items: items.slice(q.skip, q.skip + q.take),
      total: items.length,
      skip: q.skip,
      take: q.take,
      priceRange,
    };
  }

  findOne(id: number, lang: Lang) {
    const { products, sections, categories } = this.dataService.view(lang);
    const product = products.find((p) => p.id === id);
    if (!product) throw new NotFoundException('Product not found');
    const related = products
      .filter((p) => p.id !== id && (p.categoryId === product.categoryId || p.sectionId === product.sectionId))
      .sort((a, b) => Number(b.categoryId === product.categoryId) - Number(a.categoryId === product.categoryId))
      .slice(0, 10);
    return {
      ...product,
      section: sections.find((s) => s.id === product.sectionId) ?? null,
      category: categories.find((c) => c.id === product.categoryId) ?? null,
      related,
    };
  }
}
