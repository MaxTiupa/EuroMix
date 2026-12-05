import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { DataService } from '../data/data.service';
import { ProductsService } from './products.service';

const num = (v?: string) => (v === undefined || v === '' || isNaN(Number(v)) ? undefined : Number(v));

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  /**
   * GET /products?lang=uk&section=frozen&category=3&search=pelmeni&minPrice=10&maxPrice=50
   *              &sort=price_asc|price_desc|name&skip=0&take=24
   * Without `section` returns products from all sections.
   */
  @Get()
  findAll(
    @Query('lang') lang?: string,
    @Query('section') section?: string,
    @Query('category') category?: string,
    @Query('search') search?: string,
    @Query('minPrice') minPrice?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('sort') sort?: string,
    @Query('skip') skip?: string,
    @Query('take') take?: string,
  ) {
    return this.productsService.findAll({
      lang: DataService.parseLang(lang),
      section,
      category: num(category),
      search: search?.trim() || undefined,
      minPrice: num(minPrice),
      maxPrice: num(maxPrice),
      sort,
      skip: Math.max(num(skip) ?? 0, 0),
      take: Math.min(Math.max(num(take) ?? 24, 1), 100),
    });
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @Query('lang') lang?: string) {
    return this.productsService.findOne(id, DataService.parseLang(lang));
  }
}
