import { DiscountModel } from '../model/discounts.model';
import { DiscountWithRelations } from '../types/discount-with-relations.interface';

export abstract class IDiscountRepository {
  abstract save(discount: DiscountModel): Promise<DiscountModel>;
  abstract findById(id: string): Promise<DiscountModel | null>;
  abstract findAll(): Promise<DiscountModel[]>;
  abstract findByIdWithRelations(
    id: string,
  ): Promise<DiscountWithRelations | null>;
  abstract findAllWithRelations(): Promise<DiscountWithRelations[]>;
  abstract delete(id: string): Promise<void>;
}
