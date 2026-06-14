import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Product } from '../../products/entities/product.entity';

@Entity('order_products')
export class OrderProduct {
  @PrimaryGeneratedColumn()
  id: number;

  
  @Column({ type: 'datetime', nullable: true }) 
fecha_pago: Date;

  @Column({ type: 'int', default: 1 })
  quantity: number;

  @Column({ type: 'varchar', length: 50, default: 'cart' }) // 'cart' o 'paid'
  status: string;

  @ManyToOne(() => User, (user) => user.orderProducts, { onDelete: 'CASCADE' })
  user: User;

  @ManyToOne(() => Product, (product) => product.orderProducts, { onDelete: 'CASCADE' })
  product: Product;
}