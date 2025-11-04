import { WarehouseModel } from '../model/warehouses.model';
import { WarehouseCreateData } from '../types/warehouse-create-data.interface';
import { WarehouseUpdateData } from '../types/warehouse-update-data.interface';
import { WarehouseWithRelations } from '../types/warehouse-with-relations.interface';

export abstract class IWarehouseService {
  abstract create(data: WarehouseCreateData): Promise<WarehouseModel>;
  abstract findOne(id: string): Promise<WarehouseModel>;
  abstract findAll(): Promise<WarehouseModel[]>;
  abstract findOneWithRelations(id: string): Promise<WarehouseWithRelations>;
  abstract findAllWithRelations(): Promise<WarehouseWithRelations[]>;
  abstract update(
    id: string,
    data: WarehouseUpdateData,
  ): Promise<WarehouseModel>;
  abstract updateCapacity(
    id: string,
    newCapacity: number,
  ): Promise<WarehouseModel>;
  abstract delete(id: string): Promise<void>;
}
