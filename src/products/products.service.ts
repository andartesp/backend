import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
  ) {}

  async create(productData: any) {
    
    if (!productData.image) {
      productData.image = '/ElchinoCHINCHUN.png';
    }
    const newProduct = this.productsRepository.create(productData);
    return this.productsRepository.save(newProduct);
  }

  async findAll(query?: string) {
    if (query) {
      return this.productsRepository.find({
        where: [
          { name: Like(`%${query}%`) },
          { description: Like(`%${query}%`) }
        ],
      });
    }
    return this.productsRepository.find();
  }

  async findOne(id: number) {
    return this.productsRepository.findOne({ where: { id } });
  }

  async update(id: number, updateProductDto: any) {
    return this.productsRepository.update(id, updateProductDto);
  }

  async remove(id: number) {
    return this.productsRepository.delete(id);
  }
}