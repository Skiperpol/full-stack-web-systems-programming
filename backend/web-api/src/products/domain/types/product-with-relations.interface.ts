export interface ProductWithRelations {
  id: string;
  name: string;
  price: number;
  description: string;
  warehouseId: string;
  clientId: string;
  discountId: string | null | undefined;
  warehouse?: any;
  client?: any;
  discount?: any;
}
