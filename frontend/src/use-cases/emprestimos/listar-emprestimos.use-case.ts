import { apiClient } from 'config/services/api-client';
import { Emprestimo, StatusEmprestimo } from 'types';

export type ListarEmprestimosParams = {
  membroId?: number;
  status?: StatusEmprestimo;
  livroId?: number;
  _sort?: string;
  _order?: 'asc' | 'desc';
};

export class ListarEmprestimosUseCase {
  private api = apiClient;

  async handle(params?: ListarEmprestimosParams) {
    const { data } = await this.api.get<Emprestimo[]>('/emprestimos', { params });
    return data;
  }
}
