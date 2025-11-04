import { Entity, Column, PrimaryColumn, OneToMany } from 'typeorm';
import { ProductTypeOrmEntity } from '../../../products/adapters/persistence/product.entity';

@Entity('clients')
export class ClientTypeOrmEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  email: string;

  @Column()
  phone: string;

  @OneToMany(
    () => ProductTypeOrmEntity,
    (product: ProductTypeOrmEntity) => product.client,
  )
  products: ProductTypeOrmEntity[];
}
