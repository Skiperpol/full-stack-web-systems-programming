export interface ClientWithRelations {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  products?: any[];
}
