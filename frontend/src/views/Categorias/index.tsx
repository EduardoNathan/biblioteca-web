'use client';

import { useEffect, useState } from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';

import { Header } from 'components/Header';
import { Footer } from 'components/Footer';
import { PageHeader } from 'components/PageHeader';
import { CategoryChip } from 'components/CategoryChip';
import { LoadingSpinner } from 'components/LoadingSpinner';
import { ErrorState } from 'components/ErrorState';

import { ListarCategoriasUseCase } from 'use-cases/categorias/listar-categorias.use-case';
import { Categoria } from 'types';

export function Categorias() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    new ListarCategoriasUseCase()
      .handle()
      .then(setCategorias)
      .catch(() => setErro('Não foi possível carregar as categorias.'))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <>
      <Header />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <PageHeader titulo="Categorias" subtitulo="Navegue pelo acervo por categoria" />

        {isLoading && <LoadingSpinner />}
        {!isLoading && erro && <ErrorState mensagem={erro} />}
        {!isLoading && !erro && (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
            {categorias.map((categoria) => (
              <CategoryChip key={categoria.id} categoria={categoria} />
            ))}
          </Box>
        )}
      </Container>
      <Footer />
    </>
  );
}
