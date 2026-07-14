import { apiClient } from 'config/services/api-client';
import { Autor } from 'types';

export type ListarAutoresParams = {
  nacionalidade?: string;
  q?: string;
};

export class ListarAutoresUseCase {
  private api = apiClient;

  async handle(params?: ListarAutoresParams) {
    const { data, headers } = await this.api.get<Autor[]>('/autores', { params });
    return { data, total: Number(headers['x-total-count'] ?? data.length) };
  }
}
