import { apiClient } from 'config/services/api-client';

export class DeletarLivroUseCase {
  private api = apiClient;

  async handle(id: number) {
    await this.api.delete(`/livros/${id}`);
  }
}
