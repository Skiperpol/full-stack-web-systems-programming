import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { ProductTypeOrmEntity } from '../products/adapters/persistence/product.entity';
import { WarehouseTypeOrmEntity } from '../warehouses/adapters/persistence/warehouse.entity';
import { DiscountTypeOrmEntity } from '../discounts/adapters/persistence/discount.entity';
import { ClientTypeOrmEntity } from '../clients/adapters/persistence/client.entity';

export const databaseConfig = (
  configService: ConfigService,
): TypeOrmModuleOptions => ({
  type: 'postgres',
  host: configService.get<string>('POSTGRES_HOST'),
  port: configService.get<number>('POSTGRES_PORT'),
  username: configService.get<string>('POSTGRES_USER'),
  password: configService.get<string>('POSTGRES_PASSWORD'),
  database: configService.get<string>('POSTGRES_DB'),
  entities: [
    ProductTypeOrmEntity,
    WarehouseTypeOrmEntity,
    DiscountTypeOrmEntity,
    ClientTypeOrmEntity,
  ],
  synchronize:
    configService.get<string>('NODE_ENV', 'development') !== 'production',
  logging:
    configService.get<string>('NODE_ENV', 'development') === 'development',
  ssl: { rejectUnauthorized: false },
});
