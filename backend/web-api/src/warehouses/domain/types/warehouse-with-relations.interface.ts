export interface WarehouseWithRelations {
  id: string;
  name: string;
  address: string;
  capacity: number;
  products?: any[];
}
