import { apiClient } from 'config/services/api-client';
import { Categoria } from 'types';

export class ListarCategoriasUseCase {
  private api = apiClient;

  async handle() {
    const { data } = await this.api.get<Categoria[]>('/categorias');
    return data;
  }
}
