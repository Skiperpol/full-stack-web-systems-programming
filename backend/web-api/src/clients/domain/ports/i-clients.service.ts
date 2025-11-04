import { ClientModel } from '../model/clients.model';
import { ClientCreateData } from '../types/client-create-data.interface';
import { ClientUpdateData } from '../types/client-update-data.interface';
import { ClientWithRelations } from '../types/client-with-relations.interface';

export abstract class IClientService {
  abstract create(data: ClientCreateData): Promise<ClientModel>;
  abstract findOne(id: string): Promise<ClientModel>;
  abstract findAll(): Promise<ClientModel[]>;
  abstract findOneWithRelations(id: string): Promise<ClientWithRelations>;
  abstract findAllWithRelations(): Promise<ClientWithRelations[]>;
  abstract update(id: string, data: ClientUpdateData): Promise<ClientModel>;
  abstract updateEmail(id: string, newEmail: string): Promise<ClientModel>;
  abstract delete(id: string): Promise<void>;
}
