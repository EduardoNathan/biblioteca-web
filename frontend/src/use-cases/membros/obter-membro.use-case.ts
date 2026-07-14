import { apiClient } from 'config/services/api-client';
import { Membro } from 'types';

export class ObterMembroUseCase {
  private api = apiClient;

  async handle(id: number | string) {
    const { data } = await this.api.get<Membro>(`/membros/${id}`);
    return data;
  }
}
