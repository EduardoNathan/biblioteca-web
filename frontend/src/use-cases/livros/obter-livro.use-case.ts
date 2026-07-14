import { apiClient } from 'config/services/api-client';
import { Livro } from 'types';

export class ObterLivroUseCase {
  private api = apiClient;

  async handle(id: number | string) {
    const { data } = await this.api.get<Livro>(`/livros/${id}`);
    return data;
  }
}
