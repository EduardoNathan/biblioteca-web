import { useEffect, useState } from 'react';

/**
 * Retorna uma versão "atrasada" do valor recebido, só atualizando depois
 * que o usuário parar de alterá-lo pelo tempo definido em `delay`.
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
