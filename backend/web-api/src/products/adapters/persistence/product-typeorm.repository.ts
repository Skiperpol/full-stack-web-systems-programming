import { IProductRepository } from '../../domain/ports/i-products.repository';
import { ProductWithRelations } from '../../domain/types/product-with-relations.interface';
import { ProductModel } from '../../domain/model/products.model';
import { ProductTypeOrmEntity } from './product.entity';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WarehouseTypeOrmEntity } from '../../../warehouses/adapters/persistence/warehouse.entity';
import { ClientTypeOrmEntity } from '../../../clients/adapters/persistence/client.entity';
import { DiscountTypeOrmEntity } from '../../../discounts/adapters/persistence/discount.entity';

@Injectable()
export class ProductTypeOrmRepository implements IProductRepository {
  constructor(
    @InjectRepository(ProductTypeOrmEntity)
    private readonly repository: Repository<ProductTypeOrmEntity>,
  ) {}

  private toDomain(entity: ProductTypeOrmEntity): ProductModel {
    return new ProductModel(
      entity.id,
      entity.name,
      entity.price,
      entity.description,
      entity.warehouseId,
      entity.clientId,
      entity.discountId ?? null,
    );
  }

  private toPersistence(model: ProductModel): ProductTypeOrmEntity {
    const entity = new ProductTypeOrmEntity();
    entity.id = model.id;
    entity.name = model.name;
    entity.price = model.price;
    entity.description = model.description;
    entity.warehouseId = model.warehouseId;
    entity.clientId = model.clientId;
    entity.discountId = model.discountId;
    return entity;
  }

  async save(product: ProductModel): Promise<ProductModel> {
    const entity = this.toPersistence(product);

    entity.warehouse = { id: product.warehouseId } as WarehouseTypeOrmEntity;
    entity.client = { id: product.clientId } as ClientTypeOrmEntity;

    if (product.discountId) {
      entity.discount = { id: product.discountId } as DiscountTypeOrmEntity;
    } else {
      entity.discount = null;
    }

    const savedEntity = await this.repository.save(entity);
    return this.toDomain(savedEntity);
  }

  async findById(id: string): Promise<ProductModel | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? this.toDomain(entity) : null;
  }

  async findAll(): Promise<ProductModel[]> {
    const entities = await this.repository.find();
    return entities.map((entity) => this.toDomain(entity));
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }

  async deleteAll(): Promise<void> {
    await this.repository.clear();
  }

  async findByIdWithRelations(
    id: string,
  ): Promise<ProductWithRelations | null> {
    const entity = await this.repository.findOne({
      where: { id },
      relations: ['warehouse', 'client', 'discount'],
    });
    return entity ? this.toProductWithRelations(entity) : null;
  }

  async findAllWithRelations(): Promise<ProductWithRelations[]> {
    const entities = await this.repository.find({
      relations: ['warehouse', 'client', 'discount'],
    });
    return entities.map((entity) => this.toProductWithRelations(entity));
  }

  async findByClientId(clientId: string): Promise<ProductModel[]> {
    const entities = await this.repository.find({
      where: { clientId },
    });
    return entities.map((entity) => this.toDomain(entity));
  }

  async findByWarehouseId(warehouseId: string): Promise<ProductModel[]> {
    const entities = await this.repository.find({
      where: { warehouseId },
    });
    return entities.map((entity) => this.toDomain(entity));
  }

  async findByDiscountId(discountId: string): Promise<ProductModel[]> {
    const entities = await this.repository.find({
      where: { discountId },
    });
    return entities.map((entity) => this.toDomain(entity));
  }

  private toProductWithRelations(
    entity: ProductTypeOrmEntity,
  ): ProductWithRelations {
    return {
      id: entity.id,
      name: entity.name,
      price: entity.price,
      description: entity.description,
      warehouseId: entity.warehouseId,
      clientId: entity.clientId,
      discountId: entity.discountId,
      warehouse: entity.warehouse,
      client: entity.client,
      discount: entity.discount,
    };
  }
}
