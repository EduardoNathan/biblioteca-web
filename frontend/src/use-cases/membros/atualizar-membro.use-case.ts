import { apiClient } from 'config/services/api-client';
import { Membro } from 'types';

export class AtualizarMembroUseCase {
  private api = apiClient;

  async handle(id: number, payload: Partial<Omit<Membro, 'id'>>) {
    const { data } = await this.api.patch<Membro>(`/membros/${id}`, payload);
    return data;
  }
}
