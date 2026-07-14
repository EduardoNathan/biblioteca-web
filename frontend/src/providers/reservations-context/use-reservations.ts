import { useContext } from 'react';
import { ReservationsContext } from 'providers/reservations-context/reservations.context';

export function useReservations() {
  const context = useContext(ReservationsContext);

  if (!context) {
    throw new Error('useReservations deve ser usado dentro de um ReservationsProvider');
  }

  return context;
}
