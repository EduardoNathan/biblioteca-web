'use client';

import { useEffect, useState } from 'react';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Tooltip from '@mui/material/Tooltip';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import Rating from '@mui/material/Rating';

import { Header } from 'components/Header';
import { Footer } from 'components/Footer';
import { Button } from 'components/Button';
import { LoadingSpinner } from 'components/LoadingSpinner';
import { ErrorState } from 'components/ErrorState';
import { useNavigate } from 'routing';
import { useReservations } from 'providers/reservations-context/use-reservations';

import { ObterLivroUseCase } from 'use-cases/livros/obter-livro.use-case';
import { ObterAutorUseCase } from 'use-cases/autores/obter-autor.use-case';
import { ListarCategoriasUseCase } from 'use-cases/categorias/listar-categorias.use-case';
import { ListarAvaliacoesPorLivroUseCase } from 'use-cases/avaliacoes/listar-avaliacoes-por-livro.use-case';
import { Autor, Avaliacao, Categoria, Livro } from 'types';

type LivroDetalheProps = {
  livroId: string;
};

export function LivroDetalhe({ livroId }: LivroDetalheProps) {
  const navigate = useNavigate();
  const { adicionarReserva, livrosReservados } = useReservations();

  const [livro, setLivro] = useState<Livro | null>(null);
  const [autor, setAutor] = useState<Autor | null>(null);
  const [categoria, setCategoria] = useState<Categoria | null>(null);
  const [avaliacoes, setAvaliacoes] = useState<Avaliacao[]>();
  const [isLoading, setIsLoading] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    setIsLoading(true);
    setErro(null);

    new ObterLivroUseCase()
      .handle(livroId)
      .then(async (livroEncontrado) => {
        setLivro(livroEncontrado);

        const [autorEncontrado, categorias] = await Promise.all([
          new ObterAutorUseCase().handle(livroEncontrado.autorId),
          new ListarCategoriasUseCase().handle()
        ]);

        setAutor(autorEncontrado);
        setCategoria(categorias.find((item) => item.id === livroEncontrado.categoriaId) ?? null);
      })
      .catch(() => setErro('Não foi possível carregar este livro.'))
      .finally(() => setIsLoading(false));
  }, [livroId]);

  // BUG-006: a busca de avaliações roda numa efeito independente do
  // carregamento principal do livro (`isLoading` acima só cobre livro +
  // autor + categoria). Isso significa que a tela pode ser liberada para
  // renderizar o cálculo de média antes de `avaliacoes` ter sido
  // preenchido, e mesmo quando a requisição termina, um livro sem nenhuma
  // avaliação chega como array vazio — sem tratamento especial, o cálculo
  // abaixo gera `NaN` (ou quebra, se `avaliacoes` ainda for `undefined`).
  useEffect(() => {
    if (!livro) {
      return;
    }

    new ListarAvaliacoesPorLivroUseCase()
      .handle(livro.id)
      .then(setAvaliacoes)
      .catch(() => {
        // falha ao carregar avaliações não deveria travar a tela do livro
      });
  }, [livro]);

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

  if (erro || !livro) {
    return (
      <>
        <Header />
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <ErrorState mensagem={erro ?? 'Livro não encontrado.'} />
        </Container>
        <Footer />
      </>
    );
  }

  // Cálculo da nota média — quebra quando `avaliacoes` ainda é undefined
  // (efeito de avaliações não terminou) e vira NaN quando o array é [].
  // O cast abaixo silencia o TypeScript, mas não protege o app em runtime.
  const listaAvaliacoes = avaliacoes as Avaliacao[];
  const mediaAvaliacoes =
    listaAvaliacoes.reduce((acumulado, avaliacao) => acumulado + avaliacao.nota, 0) /
    listaAvaliacoes.length;

  const jaReservado = livrosReservados.some((item) => item.id === livro.id);

  return (
    <>
      <Header />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Box
              sx={{
                height: 320,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: 'secondary.main',
                borderRadius: 2,
                color: 'primary.contrastText'
              }}
            >
              <MenuBookIcon sx={{ fontSize: 96, opacity: 0.8 }} />
            </Box>
          </Grid>
          <Grid item xs={12} md={8}>
            <Typography variant="h4" fontWeight={700} gutterBottom>
              {livro.titulo}
            </Typography>

            {autor && (
              <Typography
                variant="subtitle1"
                color="primary"
                sx={{ cursor: 'pointer', display: 'inline-block', mb: 1 }}
                onClick={() => navigate(`/autores/${autor.id}`)}
              >
                {autor.nome}
              </Typography>
            )}

            {categoria && <Chip label={categoria.nome} size="small" sx={{ ml: 2 }} />}

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, my: 2 }}>
              <Rating value={mediaAvaliacoes} precision={0.5} readOnly />
              <Typography variant="body2" color="text.secondary">
                ({avaliacoes?.length ?? 0} avaliações)
              </Typography>
            </Box>

            <Typography variant="body1" sx={{ mb: 3 }}>
              {livro.sinopse}
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              {livro.quantidadeDisponivel > 0
                ? `${livro.quantidadeDisponivel} de ${livro.quantidadeTotal} exemplares disponíveis`
                : 'Nenhum exemplar disponível no momento'}
            </Typography>

            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <Button
                variant="contained"
                size="large"
                disabled={livro.quantidadeDisponivel === 0 || jaReservado}
                onClick={() => adicionarReserva(livro)}
              >
                {jaReservado ? 'Já está na sua lista' : 'Adicionar à lista de empréstimo'}
              </Button>

              <Tooltip title="Em breve">
                <span>
                  <Button variant="outlined" disabled>
                    ♥ Favoritar
                  </Button>
                </span>
              </Tooltip>
            </Box>
          </Grid>
        </Grid>
      </Container>
      <Footer />
    </>
  );
}
