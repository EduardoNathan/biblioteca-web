import { apiClient } from 'config/services/api-client';
import { Emprestimo } from 'types';

export class DevolverEmprestimoUseCase {
  private api = apiClient;

  async handle(id: number) {
    const { data } = await this.api.patch<Emprestimo>(`/emprestimos/${id}`, {
      status: 'devolvido',
      dataDevolucao: new Date().toISOString()
    });
    return data;
  }
}
