export type StatusEmprestimo = 'ativo' | 'atrasado' | 'devolvido';

export type Emprestimo = {
  id: number;
  membroId: number;
  livroId: number;
  dataEmprestimo: string;
  dataPrevistaDevolucao: string;
  dataDevolucao: string | null;
  status: StatusEmprestimo;
};
