import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
  ) {}

  async findAll(options: { skip?: number; take?: number; categoryId?: string }) {
    const { skip = 0, take = 10, categoryId } = options;

    const query = this.productsRepository.createQueryBuilder('product');

    if (categoryId) {
      query.where('product.categoryId = :categoryId', { categoryId });
    }

    const [items, total] = await query
      .skip(skip)
      .take(take)
      .getManyAndCount();

    return { items, total, skip, take };
  }

  async findOne(id: number) {
    return this.productsRepository.findOne({ where: { id } });
  }

  async findByCategory(categoryId: number) {
    return this.productsRepository.find({
      where: { categoryId },
    });
  }

  async create(product: Partial<Product>) {
    const newProduct = this.productsRepository.create(product);
    return this.productsRepository.save(newProduct);
  }

  async update(id: number, product: Partial<Product>) {
    await this.productsRepository.update(id, product);
    return this.findOne(id);
  }

  async delete(id: number) {
    return this.productsRepository.delete(id);
  }
}
