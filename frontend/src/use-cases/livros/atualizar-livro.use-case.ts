import { apiClient } from 'config/services/api-client';
import { Livro } from 'types';

export class AtualizarLivroUseCase {
  private api = apiClient;

  async handle(id: number, payload: Partial<Omit<Livro, 'id'>>) {
    const { data } = await this.api.patch<Livro>(`/livros/${id}`, payload);
    return data;
  }
}
