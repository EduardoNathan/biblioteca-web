'use client';

import { useEffect, useState } from 'react';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Box from '@mui/material/Box';

import { Header } from 'components/Header';
import { Footer } from 'components/Footer';
import { PageHeader } from 'components/PageHeader';
import { AuthorCard } from 'components/AuthorCard';
import { LoadingSpinner } from 'components/LoadingSpinner';
import { ErrorState } from 'components/ErrorState';
import { EmptyState } from 'components/EmptyState';

import { ListarAutoresUseCase } from 'use-cases/autores/listar-autores.use-case';
import { useAutoresFiltro } from 'providers/autores-filtro-context/use-autores-filtro';
import { Autor } from 'types';

export function Autores() {
  // BUG-013: `nacionalidade` vem de um Context montado no topo do app (ver
  // AutoresFiltroProvider) que nunca é resetado ao entrar/sair desta tela.
  const { nacionalidade, setNacionalidade } = useAutoresFiltro();

  const [autores, setAutores] = useState<Autor[]>([]);
  const [nacionalidades, setNacionalidades] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    setIsLoading(true);
    setErro(null);

    new ListarAutoresUseCase()
      .handle()
      .then(({ data }) => {
        setNacionalidades(Array.from(new Set(data.map((autor) => autor.nacionalidade))).sort());
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    setIsLoading(true);
    setErro(null);

    new ListarAutoresUseCase()
      .handle(nacionalidade ? { nacionalidade } : undefined)
      .then(({ data }) => setAutores(data))
      .catch(() => setErro('Não foi possível carregar os autores.'))
      .finally(() => setIsLoading(false));
  }, [nacionalidade]);

  function handleChangeNacionalidade(event: SelectChangeEvent<string>) {
    setNacionalidade(event.target.value);
  }

  return (
    <>
      <Header />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <PageHeader titulo="Autores" subtitulo="Conheça os autores do nosso acervo" />

        <Box sx={{ mb: 3, maxWidth: 260 }}>
          <FormControl fullWidth size="small">
            <InputLabel id="filtro-nacionalidade-label">Nacionalidade</InputLabel>
            <Select
              labelId="filtro-nacionalidade-label"
              label="Nacionalidade"
              value={nacionalidade}
              onChange={handleChangeNacionalidade}
            >
              <MenuItem value="">Todas</MenuItem>
              {nacionalidades.map((item) => (
                <MenuItem key={item} value={item}>
                  {item}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {isLoading && <LoadingSpinner />}
        {!isLoading && erro && <ErrorState mensagem={erro} />}
        {!isLoading && !erro && autores.length === 0 && (
          <EmptyState titulo="Nenhum autor encontrado" />
        )}
        {!isLoading && !erro && autores.length > 0 && (
          <Grid container spacing={2}>
            {autores.map((autor) => (
              <Grid item xs={12} sm={6} md={4} key={autor.id}>
                <AuthorCard autor={autor} />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
      <Footer />
    </>
  );
}
