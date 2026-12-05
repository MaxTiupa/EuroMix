import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './entities/category.entity';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private categoriesRepository: Repository<Category>,
  ) {}

  async findAll() {
    return this.categoriesRepository.find({ relations: ['products'] });
  }

  async findOne(id: number) {
    return this.categoriesRepository.findOne({ where: { id }, relations: ['products'] });
  }

  async create(category: Partial<Category>) {
    const newCategory = this.categoriesRepository.create(category);
    return this.categoriesRepository.save(newCategory);
  }

  async update(id: number, category: Partial<Category>) {
    await this.categoriesRepository.update(id, category);
    return this.findOne(id);
  }

  async delete(id: number) {
    return this.categoriesRepository.delete(id);
  }
}
