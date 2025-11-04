import { Entity, Column, PrimaryColumn, OneToMany } from 'typeorm';
import { ProductTypeOrmEntity } from '../../../products/adapters/persistence/product.entity';

@Entity('discounts')
export class DiscountTypeOrmEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column('decimal')
  percentage: number;

  @Column()
  description: string;

  @Column('timestamp')
  validFrom: Date;

  @Column('timestamp')
  validTo: Date;

  @OneToMany(
    () => ProductTypeOrmEntity,
    (product: ProductTypeOrmEntity) =>
      product.discount as DiscountTypeOrmEntity,
  )
  products: ProductTypeOrmEntity[];
}
