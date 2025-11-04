import { Entity, Column, PrimaryColumn, ManyToOne } from 'typeorm';
import { WarehouseTypeOrmEntity } from '../../../warehouses/adapters/persistence/warehouse.entity';
import { ClientTypeOrmEntity } from '../../../clients/adapters/persistence/client.entity';
import { DiscountTypeOrmEntity } from '../../../discounts/adapters/persistence/discount.entity';

@Entity('products')
export class ProductTypeOrmEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column('decimal')
  price: number;

  @Column()
  description: string;

  @Column('uuid')
  warehouseId: string;

  @ManyToOne(() => WarehouseTypeOrmEntity, (warehouse) => warehouse.products, {
    onDelete: 'RESTRICT',
  })
  warehouse: WarehouseTypeOrmEntity;

  @Column('uuid')
  clientId: string;

  @ManyToOne(() => ClientTypeOrmEntity, (client) => client.products, {
    onDelete: 'RESTRICT',
  })
  client: ClientTypeOrmEntity;

  @Column('uuid', { nullable: true })
  discountId: string | null | undefined;

  @ManyToOne(() => DiscountTypeOrmEntity, (discount) => discount.products, {
    onDelete: 'SET NULL',
    nullable: true,
  })
  discount: DiscountTypeOrmEntity | null | undefined;
}
