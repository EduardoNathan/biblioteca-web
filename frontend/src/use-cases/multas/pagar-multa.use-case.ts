import { apiClient } from 'config/services/api-client';
import { Multa } from 'types';

export class PagarMultaUseCase {
  private api = apiClient;

  async handle(id: number) {
    const { data } = await this.api.patch<Multa>(`/multas/${id}`, {
      status: 'paga',
      dataPagamento: new Date().toISOString()
    });
    return data;
  }
}
