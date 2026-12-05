import { Controller, Get, Param, Query } from '@nestjs/common';
import { DataService } from '../data/data.service';
import { CategoriesService } from './categories.service';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  /** GET /categories?lang=uk|en|ru|pl */
  @Get()
  findAll(@Query('lang') lang?: string) {
    return this.categoriesService.findAll(DataService.parseLang(lang));
  }

  /** Accepts a section slug (e.g. "frozen") or numeric id. */
  @Get(':slug')
  findOne(@Param('slug') slug: string, @Query('lang') lang?: string) {
    return this.categoriesService.findOne(slug, DataService.parseLang(lang));
  }
}
