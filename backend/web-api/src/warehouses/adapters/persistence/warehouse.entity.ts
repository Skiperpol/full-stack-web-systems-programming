import { Entity, Column, PrimaryColumn, OneToMany } from 'typeorm';
import { ProductTypeOrmEntity } from '../../../products/adapters/persistence/product.entity';

@Entity('warehouses')
export class WarehouseTypeOrmEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  address: string;

  @Column('int')
  capacity: number;

  @OneToMany(
    () => ProductTypeOrmEntity,
    (product: ProductTypeOrmEntity) => product.warehouse,
  )
  products: ProductTypeOrmEntity[];
}
