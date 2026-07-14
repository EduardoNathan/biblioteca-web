import { apiClient } from 'config/services/api-client';
import { Avaliacao } from 'types';

export class ListarAvaliacoesPorLivroUseCase {
  private api = apiClient;

  async handle(livroId: number | string) {
    const { data } = await this.api.get<Avaliacao[]>('/avaliacoes', {
      params: { livroId }
    });
    return data;
  }
}
