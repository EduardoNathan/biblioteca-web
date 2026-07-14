import { createContext } from 'react';
import { Livro } from 'types';

// NOTE: este context mistura de propósito estado de domínio (livros
// reservados) com estado de UI (modal de confirmação). Ver REF-006 no
// backlog para a refatoração futura que separa essas responsabilidades.
export type ReservationsContextData = {
  livrosReservados: Livro[];
  adicionarReserva: (livro: Livro) => void;
  removerReserva: (livroId: number) => void;
  limparReservas: () => void;
  isConfirmModalOpen: boolean;
  abrirConfirmModal: () => void;
  fecharConfirmModal: () => void;
};

export const ReservationsContext = createContext<ReservationsContextData | undefined>(
  undefined
);
