'use client';

import { ReactNode, useState } from 'react';
import { AutoresFiltroContext } from 'providers/autores-filtro-context/autores-filtro.context';

type AutoresFiltroProviderProps = {
  children: ReactNode;
};

export function AutoresFiltroProvider({ children }: AutoresFiltroProviderProps) {
  const [nacionalidade, setNacionalidade] = useState('');

  return (
    <AutoresFiltroContext.Provider value={{ nacionalidade, setNacionalidade }}>
      {children}
    </AutoresFiltroContext.Provider>
  );
}
