export type StatusMulta = 'pendente' | 'paga';

export type Multa = {
  id: number;
  membroId: number;
  emprestimoId: number;
  valor: number;
  status: StatusMulta;
  dataPagamento: string | null;
};
