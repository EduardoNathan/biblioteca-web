import { useContext } from 'react';
import { AutoresFiltroContext } from 'providers/autores-filtro-context/autores-filtro.context';

export function useAutoresFiltro() {
  const context = useContext(AutoresFiltroContext);

  if (!context) {
    throw new Error('useAutoresFiltro deve ser usado dentro de um AutoresFiltroProvider');
  }

  return context;
}
