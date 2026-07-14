'use client';

import Container from '@mui/material/Container';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import IconButton from '@mui/material/IconButton';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import Box from '@mui/material/Box';

import { Header } from 'components/Header';
import { Footer } from 'components/Footer';
import { PageHeader } from 'components/PageHeader';
import { Button } from 'components/Button';
import { EmptyState } from 'components/EmptyState';
import { useNavigate } from 'routing';
import { useReservations } from 'providers/reservations-context/use-reservations';

export function Reservas() {
  const navigate = useNavigate();
  const { livrosReservados, removerReserva } = useReservations();

  return (
    <>
      <Header />
      <Container maxWidth="md" sx={{ py: 4 }}>
        <PageHeader
          titulo="Minhas reservas"
          subtitulo="Livros separados para confirmar o empréstimo"
        />

        {livrosReservados.length === 0 ? (
          <EmptyState
            titulo="Sua lista está vazia"
            descricao="Adicione livros pelo catálogo para começar."
            acao={
              <Button variant="contained" onClick={() => navigate('/catalogo')} sx={{ mt: 1 }}>
                Ir para o catálogo
              </Button>
            }
          />
        ) : (
          <>
            <List>
              {livrosReservados.map((livro) => (
                <ListItem
                  key={livro.id}
                  divider
                  secondaryAction={
                    <IconButton edge="end" onClick={() => removerReserva(livro.id)} aria-label="Remover">
                      <DeleteOutlineIcon />
                    </IconButton>
                  }
                >
                  <ListItemText
                    primary={livro.titulo}
                    secondary={`${livro.quantidadeDisponivel} exemplar(es) disponível(is)`}
                  />
                </ListItem>
              ))}
            </List>

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
              <Button variant="contained" size="large" onClick={() => navigate('/emprestimos/confirmar')}>
                Confirmar empréstimo
              </Button>
            </Box>
          </>
        )}
      </Container>
      <Footer />
    </>
  );
}
