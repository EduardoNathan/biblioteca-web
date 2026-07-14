'use client';

import { ReactNode, useState } from 'react';
import { AutoresFiltroContext } from 'providers/autores-filtro-context/autores-filtro.context';

type AutoresFiltroProviderProps = {
  children: ReactNode;
};

// BUG-013: este provider é montado uma única vez lá no topo da árvore (nas
// Providers globais do app), então ele nunca desmonta ao navegar entre
// rotas. O filtro de nacionalidade escolhido em /autores sobrevive à
// navegação para outras telas e volta a valer quando o usuário retorna,
// mesmo que a tela pareça "limpa" nesse momento.
export function AutoresFiltroProvider({ children }: AutoresFiltroProviderProps) {
  const [nacionalidade, setNacionalidade] = useState('');

  return (
    <AutoresFiltroContext.Provider value={{ nacionalidade, setNacionalidade }}>
      {children}
    </AutoresFiltroContext.Provider>
  );
}
