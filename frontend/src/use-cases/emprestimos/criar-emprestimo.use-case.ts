import { apiClient } from 'config/services/api-client';
import { Emprestimo } from 'types';

export type CriarEmprestimoPayload = {
  membroId: number;
  livroId: number;
  dataEmprestimo: string;
  dataPrevistaDevolucao: string;
};

export class CriarEmprestimoUseCase {
  private api = apiClient;

  async handle(payload: CriarEmprestimoPayload) {
    const { data } = await this.api.post<Emprestimo>('/emprestimos', {
      ...payload,
      dataDevolucao: null,
      status: 'ativo'
    });
    return data;
  }
}
