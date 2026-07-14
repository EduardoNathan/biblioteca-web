'use client';

import { useEffect, useState } from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';

import { Header } from 'components/Header';
import { Footer } from 'components/Footer';
import { BookGrid } from 'components/BookGrid';
import { LoadingSpinner } from 'components/LoadingSpinner';
import { ErrorState } from 'components/ErrorState';
import { EmptyState } from 'components/EmptyState';

import { ObterAutorUseCase } from 'use-cases/autores/obter-autor.use-case';
import { ListarLivrosUseCase } from 'use-cases/livros/listar-livros.use-case';
import { Autor, Livro } from 'types';

type AutorDetalheProps = {
  autorId: string;
};

export function AutorDetalhe({ autorId }: AutorDetalheProps) {
  const [autor, setAutor] = useState<Autor | null>(null);
  const [livros, setLivros] = useState<Livro[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    setIsLoading(true);
    setErro(null);

    new ObterAutorUseCase()
      .handle(autorId)
      .then(async (encontrado) => {
        setAutor(encontrado);
        const { data } = await new ListarLivrosUseCase().handle({ autorId: encontrado.id });
        setLivros(data);
      })
      .catch(() => setErro('Não foi possível carregar este autor.'))
      .finally(() => setIsLoading(false));
  }, [autorId]);

  if (isLoading) {
    return (
      <>
        <Header />
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <LoadingSpinner />
        </Container>
        <Footer />
      </>
    );
  }

  if (erro || !autor) {
    return (
      <>
        <Header />
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <ErrorState mensagem={erro ?? 'Autor não encontrado.'} />
        </Container>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 4 }}>
          <Avatar sx={{ width: 96, height: 96, bgcolor: 'primary.main', fontSize: 36 }}>
            {autor.nome[0]}
          </Avatar>
          <Box>
            <Typography variant="h4" fontWeight={700}>
              {autor.nome}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              {autor.nacionalidade}
            </Typography>
          </Box>
        </Box>

        <Typography variant="body1" sx={{ mb: 4 }}>
          {autor.bio}
        </Typography>

        <Typography variant="h6" fontWeight={600} gutterBottom>
          Livros deste autor
        </Typography>

        {livros.length === 0 ? (
          <EmptyState titulo="Nenhum livro cadastrado para este autor" />
        ) : (
          <BookGrid livros={livros} />
        )}
      </Container>
      <Footer />
    </>
  );
}
