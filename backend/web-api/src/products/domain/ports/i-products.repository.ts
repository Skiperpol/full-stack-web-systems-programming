import { ProductModel } from '../model/products.model';
import { ProductWithRelations } from '../types/product-with-relations.interface';

export abstract class IProductRepository {
  abstract save(product: ProductModel): Promise<ProductModel>;
  abstract findById(id: string): Promise<ProductModel | null>;
  abstract findAll(): Promise<ProductModel[]>;
  abstract findByIdWithRelations(
    id: string,
  ): Promise<ProductWithRelations | null>;
  abstract findAllWithRelations(): Promise<ProductWithRelations[]>;
  abstract findByClientId(clientId: string): Promise<ProductModel[]>;
  abstract findByWarehouseId(warehouseId: string): Promise<ProductModel[]>;
  abstract findByDiscountId(discountId: string): Promise<ProductModel[]>;
  abstract delete(id: string): Promise<void>;
}
