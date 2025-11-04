export interface ProductUpdateData {
  name?: string;
  price?: number;
  description?: string;
  warehouseId?: string;
  clientId?: string;
  discountId?: string | null;
}
