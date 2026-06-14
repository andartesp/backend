import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './user.entity';
import { Product } from '../../products/entities/product.entity'; // Ajusta la ruta exacta a tu entidad Product

@Entity('order_products')
export class OrderProduct {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', default: () => "CURRENT_TIMESTAMP" })
  fecha_pago: string;

  @Column({ type: 'int', default: 1 })
  quantity: number;

  @ManyToOne(() => User, (user) => user.orderProducts, { onDelete: 'CASCADE' })
  user: User;

  @ManyToOne(() => Product, (product) => product.orderProducts, { onDelete: 'CASCADE' })
  product: Product;
}