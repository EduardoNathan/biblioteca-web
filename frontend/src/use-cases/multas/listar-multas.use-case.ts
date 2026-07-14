import { apiClient } from 'config/services/api-client';
import { Multa } from 'types';

export type ListarMultasParams = {
  membroId?: number;
  status?: 'pendente' | 'paga';
};

export class ListarMultasUseCase {
  private api = apiClient;

  async handle(params?: ListarMultasParams) {
    const { data } = await this.api.get<Multa[]>('/multas', { params });
    return data;
  }
}
