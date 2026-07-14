import { createContext } from 'react';

export type AutoresFiltroContextData = {
  nacionalidade: string;
  setNacionalidade: (nacionalidade: string) => void;
};

export const AutoresFiltroContext = createContext<AutoresFiltroContextData | undefined>(
  undefined
);
