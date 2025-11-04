import { ClientModel } from '../model/clients.model';
import { ClientWithRelations } from '../types/client-with-relations.interface';

export abstract class IClientRepository {
  abstract save(client: ClientModel): Promise<ClientModel>;
  abstract findById(id: string): Promise<ClientModel | null>;
  abstract findAll(): Promise<ClientModel[]>;
  abstract findByIdWithRelations(
    id: string,
  ): Promise<ClientWithRelations | null>;
  abstract findAllWithRelations(): Promise<ClientWithRelations[]>;
  abstract delete(id: string): Promise<void>;
}
