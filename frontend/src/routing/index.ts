'use client';

import { useCallback, useMemo } from 'react';
import {
  useRouter,
  usePathname,
  useParams as useNextParams,
  useSearchParams as useNextSearchParams
} from 'next/navigation';

export { useNextParams as useParams };

/**
 * Shim que expõe uma API no estilo react-router por cima do next/navigation.
 * Todo o app deve importar utilitários de navegação daqui, nunca diretamente
 * de 'next/navigation', para manter a camada de roteamento isolada do Next.
 */

export function useNavigate() {
  const router = useRouter();

  return useCallback(
    (to: string, options?: { replace?: boolean }) => {
      if (options?.replace) {
        router.replace(to);
      } else {
        router.push(to);
      }
    },
    [router]
  );
}

export function useLocation() {
  const pathname = usePathname();
  const searchParams = useNextSearchParams();

  return useMemo(
    () => ({
      pathname,
      search: searchParams?.toString() ? `?${searchParams.toString()}` : ''
    }),
    [pathname, searchParams]
  );
}

export type SearchParamsHelper = {
  get: (key: string) => string | null;
  getAll: (key: string) => string[];
  toString: () => string;
  entries: () => URLSearchParams;
};

/**
 * Retorna um helper de leitura para os query params atuais, no formato
 * URLSearchParams. Para escrever, use useNavigate() junto de buildSearch().
 */
export function useSearchParams(): SearchParamsHelper {
  const searchParams = useNextSearchParams();

  return useMemo(() => {
    const params = new URLSearchParams(searchParams?.toString() ?? '');
    return {
      get: (key: string) => params.get(key),
      getAll: (key: string) => params.getAll(key),
      toString: () => params.toString(),
      entries: () => params
    };
  }, [searchParams]);
}

/**
 * Monta uma query string a partir de um objeto simples, ignorando chaves
 * com valor vazio/undefined/null.
 */
export function buildSearch(params: Record<string, string | number | undefined | null>) {
  const search = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      search.set(key, String(value));
    }
  });

  const query = search.toString();
  return query ? `?${query}` : '';
}
