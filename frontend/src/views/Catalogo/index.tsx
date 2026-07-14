'use client';

import { useEffect, useState } from 'react';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { Header } from 'components/Header';
import { Footer } from 'components/Footer';
import { PageHeader } from 'components/PageHeader';
import { SearchInput } from 'components/SearchInput';
import { BookGrid } from 'components/BookGrid';
import { LoadingSpinner } from 'components/LoadingSpinner';
import { ErrorState } from 'components/ErrorState';
import { EmptyState } from 'components/EmptyState';

import { ListarLivrosUseCase } from 'use-cases/livros/listar-livros.use-case';
import { ListarCategoriasUseCase } from 'use-cases/categorias/listar-categorias.use-case';
import { ListarAutoresUseCase } from 'use-cases/autores/listar-autores.use-case';
import { Autor, Categoria, Livro } from 'types';

const LIMITE_POR_PAGINA = 8;

// NOTE: a lógica de paginação e filtros do Catálogo fica toda aqui dentro
// do componente de propósito (ver REF-008 no backlog — extração futura
// para um hook `useBookCatalog`).
type FiltrosCatalogo = {
  busca?: string;
  categoriaId?: number;
  autorId?: number;
};

export function Catalogo() {
  const [livros, setLivros] = useState<Livro[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [filtros, setFiltros] = useState<FiltrosCatalogo>({});
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [autores, setAutores] = useState<Autor[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const autorNomePorId = Object.fromEntries(autores.map((autor) => [autor.id, autor.nome]));

  useEffect(() => {
    new ListarCategoriasUseCase()
      .handle()
      .then(setCategorias)
      .catch(() => {
        // lista de categorias é auxiliar para o filtro — falha aqui não
        // impede o uso do catálogo, então só deixamos vazio
      });

    new ListarAutoresUseCase()
      .handle()
      .then(({ data }) => setAutores(data))
      .catch(() => {});
  }, []);

  // Dispara sempre que os filtros mudam, sempre voltando para a página 1.
  useEffect(() => {
    setIsLoading(true);
    setErro(null);

    new ListarLivrosUseCase()
      .handle({
        _page: 1,
        _limit: LIMITE_POR_PAGINA,
        q: filtros.busca || undefined,
        categoriaId: filtros.categoriaId,
        autorId: filtros.autorId
      })
      .then(({ data, total: totalEncontrado }) => {
        setLivros(data);
        setTotal(totalEncontrado);
        setPage(1);
      })
      .catch(() => {
        setErro('Não foi possível carregar os livros. Tente novamente.');
      })
      .finally(() => setIsLoading(false));
  }, [filtros]);

  function handleBuscaChange(valor: string) {
    setFiltros((prev) => ({ ...prev, busca: valor }));
  }

  function handleCategoriaChange(event: SelectChangeEvent<number | ''>) {
    const valor = event.target.value;
    const categoriaId = valor === '' ? undefined : Number(valor);

    // BUG-004: aqui deveríamos fazer merge com o filtro anterior
    // (`setFiltros(prev => ({ ...prev, categoriaId }))`), mas o objeto de
    // filtros é reconstruído do zero — a busca por texto e o autor
    // selecionado se perdem sempre que a categoria muda.
    setFiltros({ categoriaId });
  }

  function handleAutorChange(event: SelectChangeEvent<number | ''>) {
    const valor = event.target.value;
    const autorId = valor === '' ? undefined : Number(valor);
    setFiltros((prev) => ({ ...prev, autorId }));
  }

  // BUG-007: a troca de página não reenvia os filtros atuais (categoria,
  // autor, busca) para a API — nem sincroniza a página/filtros com a URL —
  // então ao ir para a página 2 a lista volta a mostrar todos os livros.
  function handlePageChange(novaPagina: number) {
    setPage(novaPagina);
    setIsLoading(true);
    setErro(null);

    new ListarLivrosUseCase()
      .handle({
        _page: novaPagina,
        _limit: LIMITE_POR_PAGINA
      })
      .then(({ data, total: totalEncontrado }) => {
        setLivros(data);
        setTotal(totalEncontrado);
      })
      .catch(() => {
        setErro('Não foi possível carregar os livros. Tente novamente.');
      })
      .finally(() => setIsLoading(false));
  }

  const totalPaginas = Math.max(1, Math.ceil(total / LIMITE_POR_PAGINA));

  return (
    <>
      <Header />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <PageHeader titulo="Catálogo" subtitulo="Explore o acervo completo da biblioteca" />

        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} md={4}>
            <SearchInput
              value={filtros.busca ?? ''}
              onChange={handleBuscaChange}
              placeholder="Buscar por título..."
            />
          </Grid>
          <Grid item xs={6} md={4}>
            <FormControl fullWidth size="small">
              <InputLabel id="filtro-categoria-label">Categoria</InputLabel>
              <Select
                labelId="filtro-categoria-label"
                label="Categoria"
                value={filtros.categoriaId ?? ''}
                onChange={handleCategoriaChange}
              >
                <MenuItem value="">Todas</MenuItem>
                {categorias.map((categoria) => (
                  <MenuItem key={categoria.id} value={categoria.id}>
                    {categoria.nome}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={6} md={4}>
            <FormControl fullWidth size="small">
              <InputLabel id="filtro-autor-label">Autor</InputLabel>
              <Select
                labelId="filtro-autor-label"
                label="Autor"
                value={filtros.autorId ?? ''}
                onChange={handleAutorChange}
              >
                <MenuItem value="">Todos</MenuItem>
                {autores.map((autor) => (
                  <MenuItem key={autor.id} value={autor.id}>
                    {autor.nome}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>

        {isLoading && <LoadingSpinner />}
        {!isLoading && erro && <ErrorState mensagem={erro} />}
        {!isLoading && !erro && livros.length === 0 && (
          <EmptyState titulo="Nenhum livro encontrado" descricao="Tente ajustar os filtros de busca." />
        )}
        {!isLoading && !erro && livros.length > 0 && (
          <>
            <BookGrid livros={livros} autorNomePorId={autorNomePorId} />

            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, mt: 4 }}>
              <Button
                variant="outlined"
                disabled={page <= 1}
                onClick={() => handlePageChange(page - 1)}
              >
                Anterior
              </Button>
              <Typography variant="body2">
                Página {page} de {totalPaginas}
              </Typography>
              <Button
                variant="outlined"
                disabled={page >= totalPaginas}
                onClick={() => handlePageChange(page + 1)}
              >
                Próxima
              </Button>
            </Box>
          </>
        )}
      </Container>
      <Footer />
    </>
  );
}
