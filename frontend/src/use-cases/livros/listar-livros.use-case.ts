import { apiClient } from 'config/services/api-client';
import { Livro } from 'types';

export type ListarLivrosParams = {
  _page?: number;
  _limit?: number;
  q?: string;
  categoriaId?: number;
  autorId?: number;
  _sort?: string;
  _order?: 'asc' | 'desc';
};

export class ListarLivrosUseCase {
  private api = apiClient;

  async handle(params?: ListarLivrosParams) {
    const { data, headers } = await this.api.get<Livro[]>('/livros', { params });
    return { data, total: Number(headers['x-total-count'] ?? 0) };
  }
}
