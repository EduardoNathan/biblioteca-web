import { createContext } from 'react';
import { Livro } from 'types';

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
