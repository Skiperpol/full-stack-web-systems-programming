import { ProductModel } from '../model/products.model';
import { ProductCreateData } from '../types/product-create-data.interface';
import { ProductUpdateData } from '../types/product-update-data.interface';
import { ProductWithRelations } from '../types/product-with-relations.interface';

export abstract class IProductService {
  abstract create(data: ProductCreateData): Promise<ProductModel>;
  abstract findOne(id: string): Promise<ProductModel>;
  abstract findAll(): Promise<ProductModel[]>;
  abstract findOneWithRelations(id: string): Promise<ProductWithRelations>;
  abstract findAllWithRelations(): Promise<ProductWithRelations[]>;
  abstract findByClientId(clientId: string): Promise<ProductModel[]>;
  abstract findByWarehouseId(warehouseId: string): Promise<ProductModel[]>;
  abstract findByDiscountId(discountId: string): Promise<ProductModel[]>;
  abstract update(id: string, data: ProductUpdateData): Promise<ProductModel>;
  abstract updatePrice(id: string, newPrice: number): Promise<ProductModel>;
  abstract delete(id: string): Promise<void>;
}
