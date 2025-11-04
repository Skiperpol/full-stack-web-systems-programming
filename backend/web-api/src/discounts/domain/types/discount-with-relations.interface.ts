export interface DiscountWithRelations {
  id: string;
  name: string;
  percentage: number;
  description: string;
  validFrom: Date;
  validTo: Date;
  products?: any[];
}
