import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { Product } from '../products/entities/product.entity'; 
import { OrderProduct } from './entities/order-product.entity'; 

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Product)
    private readonly productsRepository: Repository<Product>,

    @InjectRepository(OrderProduct)
    private readonly orderProductRepository: Repository<OrderProduct>, 
  ) {}

  async create(createOrderDto: CreateOrderDto) {
    const { userId, products } = createOrderDto;

    
    if (products && products.length > 0) {
      for (const item of products) {
        const product = await this.productsRepository.findOne({ where: { id: item.productId } });
        
        if (!product) {
          throw new NotFoundException(`El producto con ID ${item.productId} no existe.`);
        }

        if (product.stock < item.quantity) {
          throw new BadRequestException(
            `¡Stock insuficiente para "${product.name}"! Quedan ${product.stock} uds. y pides ${item.quantity}.`
          );
        }
      }
    }

    
    const savedRecords: OrderProduct[] = [];
    if (products && products.length > 0) {
      for (const item of products) {
        const product = await this.productsRepository.findOne({ where: { id: item.productId } });
        
        if (product) {
          
          const orderProduct = this.orderProductRepository.create({
            quantity: item.quantity,
            status: 'paid',               
            fecha_pago: new Date(),       
            user: { id: userId } as any,  
            product: product,             
          });
          
          const savedRecord = await this.orderProductRepository.save(orderProduct);
          savedRecords.push(savedRecord);

          
          product.stock -= item.quantity;
          await this.productsRepository.save(product);
        }
      }
    }
    
    
    return savedRecords; 
  }

  async findAll() {
    return await this.orderProductRepository.find({ relations: ['user', 'product'] });
  }

  async findOne(id: number) {
    return await this.orderProductRepository.findOne({ where: { id }, relations: ['user', 'product'] });
  }

  async update(id: number, updateOrderDto: UpdateOrderDto) {
    
    return { message: 'Update not implemented for direct table rows' };
  }

  async remove(id: number) {
    return await this.orderProductRepository.delete(id);
  }
}