import { apiClient } from 'config/services/api-client';
import { Emprestimo } from 'types';

export class ObterEmprestimoUseCase {
  private api = apiClient;

  async handle(id: number | string) {
    const { data } = await this.api.get<Emprestimo>(`/emprestimos/${id}`);
    return data;
  }
}
