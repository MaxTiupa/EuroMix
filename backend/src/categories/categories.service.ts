import { Injectable, NotFoundException } from '@nestjs/common';
import { CatalogView, DataService, Lang } from '../data/data.service';
import { Section } from '../data/data.types';

@Injectable()
export class CategoriesService {
  constructor(private readonly dataService: DataService) {}

  /** Section with its non-empty sub-categories and product counts. */
  private withCategories(view: CatalogView, section: Section) {
    const sectionProducts = view.products.filter((p) => p.sectionId === section.id);
    const subcategories = view.categories
      .filter((c) => c.sectionId === section.id)
      .map((c) => ({ ...c, productCount: sectionProducts.filter((p) => p.categoryId === c.id).length }))
      .filter((c) => c.productCount > 0);
    return { ...section, productCount: sectionProducts.length, subcategories };
  }

  /** All sections that have at least one product. */
  findAll(lang: Lang) {
    const view = this.dataService.view(lang);
    return view.sections.map((s) => this.withCategories(view, s)).filter((s) => s.productCount > 0);
  }

  findOne(slugOrId: string, lang: Lang) {
    const view = this.dataService.view(lang);
    const section = view.sections.find((s) => s.slug === slugOrId || String(s.id) === slugOrId);
    if (!section) throw new NotFoundException('Category not found');
    return this.withCategories(view, section);
  }
}
