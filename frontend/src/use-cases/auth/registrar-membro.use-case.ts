import { apiClient } from 'config/services/api-client';
import { Membro } from 'types';

export type RegistrarMembroPayload = {
  nome: string;
  email: string;
  senha: string;
  telefone: string;
};

export class RegistrarMembroUseCase {
  private api = apiClient;

  async handle(payload: RegistrarMembroPayload) {
    const { data } = await this.api.post<Membro>('/membros', {
      ...payload,
      avatarUrl: '',
      tipo: 'comum',
      dataCadastro: new Date().toISOString()
    });
    return data;
  }
}
