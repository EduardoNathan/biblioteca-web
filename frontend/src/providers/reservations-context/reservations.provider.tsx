'use client';

import { ReactNode, useState } from 'react';
import { Livro } from 'types';
import { ReservationsContext } from 'providers/reservations-context/reservations.context';

type ReservationsProviderProps = {
  children: ReactNode;
};

export function ReservationsProvider({ children }: ReservationsProviderProps) {
  const [livrosReservados, setLivrosReservados] = useState<Livro[]>([]);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

  function adicionarReserva(livro: Livro) {
    setLivrosReservados((prev) => {
      if (prev.some((item) => item.id === livro.id)) {
        return prev;
      }
      return [...prev, livro];
    });
  }

  function removerReserva(livroId: number) {
    setLivrosReservados((prev) => prev.filter((item) => item.id !== livroId));
  }

  function limparReservas() {
    setLivrosReservados([]);
  }

  function abrirConfirmModal() {
    setIsConfirmModalOpen(true);
  }

  function fecharConfirmModal() {
    setIsConfirmModalOpen(false);
  }

  return (
    <ReservationsContext.Provider
      value={{
        livrosReservados,
        adicionarReserva,
        removerReserva,
        limparReservas,
        isConfirmModalOpen,
        abrirConfirmModal,
        fecharConfirmModal
      }}
    >
      {children}
    </ReservationsContext.Provider>
  );
}
