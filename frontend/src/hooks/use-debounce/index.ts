import { useEffect, useState } from 'react';

/**
 * Retorna uma versão "atrasada" do valor recebido, só atualizando depois
 * que o usuário parar de alterá-lo pelo tempo definido em `delay`.
 *
 * NOTE: hook utilitário disponível na base, mas ainda não adotado em todos
 * os campos de busca do projeto (ver IMP-003 no backlog).
 */
export function useDebounce<T>(value: T, delay = 400): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timeout);
  }, [value, delay]);

  return debouncedValue;
}
