import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsModule } from './products/products.module';
import { WarehousesModule } from './warehouses/warehouses.module';
import { DiscountsModule } from './discounts/discounts.module';
import { ClientsModule } from './clients/clients.module';
import { SeederModule } from './seeder/seeder.module';
import { databaseConfig } from './database/database.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '.env.local', '.env.development', '.env.example'],
    }),
    TypeOrmModule.forRootAsync({
      useFactory: databaseConfig,
      inject: [ConfigService],
    }),
    ProductsModule,
    WarehousesModule,
    DiscountsModule,
    ClientsModule,
    SeederModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
