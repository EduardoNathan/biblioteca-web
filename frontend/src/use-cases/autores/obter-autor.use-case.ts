import { apiClient } from 'config/services/api-client';
import { Autor } from 'types';

export class ObterAutorUseCase {
  private api = apiClient;

  async handle(id: number | string) {
    const { data } = await this.api.get<Autor>(`/autores/${id}`);
    return data;
  }
}
