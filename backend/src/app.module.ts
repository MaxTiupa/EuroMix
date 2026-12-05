import { Module } from '@nestjs/common';
import { DataModule } from './data/data.module';
import { ProductsModule } from './products/products.module';
import { CategoriesModule } from './categories/categories.module';

@Module({
  imports: [DataModule, ProductsModule, CategoriesModule],
})
export class AppModule {}
