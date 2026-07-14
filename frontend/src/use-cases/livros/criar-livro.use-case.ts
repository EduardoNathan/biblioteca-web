import { apiClient } from 'config/services/api-client';
import { Livro } from 'types';

export type CriarLivroPayload = Omit<Livro, 'id'>;

export class CriarLivroUseCase {
  private api = apiClient;

  async handle(payload: CriarLivroPayload) {
    const { data } = await this.api.post<Livro>('/livros', payload);
    return data;
  }
}
