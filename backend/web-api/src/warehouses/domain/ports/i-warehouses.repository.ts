import { WarehouseModel } from '../model/warehouses.model';
import { WarehouseWithRelations } from '../types/warehouse-with-relations.interface';

export abstract class IWarehouseRepository {
  abstract save(warehouse: WarehouseModel): Promise<WarehouseModel>;
  abstract findById(id: string): Promise<WarehouseModel | null>;
  abstract findAll(): Promise<WarehouseModel[]>;
  abstract findByIdWithRelations(
    id: string,
  ): Promise<WarehouseWithRelations | null>;
  abstract findAllWithRelations(): Promise<WarehouseWithRelations[]>;
  abstract delete(id: string): Promise<void>;
}
