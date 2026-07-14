import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Livro } from 'types';

/**
 * Único uso de RTK Query no projeto: buscar os livros em destaque da Home.
 * O restante do catálogo/domínio usa a camada de use-cases + useState local.
 */
export const destaquesApi = createApi({
  reducerPath: 'destaquesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3333/api/v1'
  }),
  endpoints: (builder) => ({
    obterDestaques: builder.query<Livro[], void>({
      query: () => '/livros?_limit=5'
    })
  })
});

export const { useObterDestaquesQuery } = destaquesApi;
