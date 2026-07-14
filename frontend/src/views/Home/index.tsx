'use client';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import PeopleIcon from '@mui/icons-material/People';
import CategoryIcon from '@mui/icons-material/Category';

import { useNavigate } from 'routing';
import { useObterDestaquesQuery } from 'store/destaquesApi';
import { LoadingSpinner } from 'components/LoadingSpinner';
import { ErrorState } from 'components/ErrorState';
import { BookGrid } from 'components/BookGrid';
import { Header } from 'components/Header';
import { Footer } from 'components/Footer';

const ATALHOS = [
  { titulo: 'Catálogo', descricao: 'Explore todo o acervo disponível', href: '/catalogo', icon: <MenuBookIcon fontSize="large" color="primary" /> },
  { titulo: 'Autores', descricao: 'Conheça os autores do acervo', href: '/autores', icon: <PeopleIcon fontSize="large" color="primary" /> },
  { titulo: 'Categorias', descricao: 'Navegue por categoria de livro', href: '/categorias', icon: <CategoryIcon fontSize="large" color="primary" /> }
];

export function Home() {
  const navigate = useNavigate();
  const { data: destaques, isLoading, isError } = useObterDestaquesQuery();

  return (
    <>
      <Header />
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          py: { xs: 6, md: 10 }
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h3" fontWeight={700} gutterBottom>
            Bem-vindo à Biblioteca Web
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9, mb: 3 }}>
            Encontre, reserve e empreste livros de todo o nosso acervo.
          </Typography>
          <Button variant="contained" color="secondary" size="large" onClick={() => navigate('/catalogo')}>
            Explorar catálogo
          </Button>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Grid container spacing={2} sx={{ mb: 6 }}>
          {ATALHOS.map((atalho) => (
            <Grid item xs={12} md={4} key={atalho.href}>
              <Card>
                <CardActionArea onClick={() => navigate(atalho.href)} sx={{ p: 2 }}>
                  <CardContent sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                    {atalho.icon}
                    <Box>
                      <Typography variant="h6">{atalho.titulo}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {atalho.descricao}
                      </Typography>
                    </Box>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Typography variant="h5" fontWeight={600} gutterBottom>
          Destaques
        </Typography>

        {isLoading && <LoadingSpinner />}
        {isError && <ErrorState mensagem="Não foi possível carregar os destaques." />}
        {destaques && <BookGrid livros={destaques} />}
      </Container>
      <Footer />
    </>
  );
}
