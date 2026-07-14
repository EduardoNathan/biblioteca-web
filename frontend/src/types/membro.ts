export type TipoMembro = 'admin' | 'comum';

export type Membro = {
  id: number;
  nome: string;
  email: string;
  senha: string;
  telefone: string;
  avatarUrl: string;
  tipo: TipoMembro;
  dataCadastro: string;
};
