'use client';

import { useEffect, useState } from 'react';
import Container from '@mui/material/Container';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Chip from '@mui/material/Chip';
import Alert from '@mui/material/Alert';

import { Header } from 'components/Header';
import { Footer } from 'components/Footer';
import { PageHeader } from 'components/PageHeader';
import { Button } from 'components/Button';
import { LoadingSpinner } from 'components/LoadingSpinner';
import { EmptyState } from 'components/EmptyState';

import { useAppSelector } from 'store';
import { ListarMultasUseCase } from 'use-cases/multas/listar-multas.use-case';
import { PagarMultaUseCase } from 'use-cases/multas/pagar-multa.use-case';
import { Multa } from 'types';

export function Multas() {
  const membro = useAppSelector((state) => state.authentication.membro);

  const [multas, setMultas] = useState<Multa[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [pagandoId, setPagandoId] = useState<number | null>(null);

  useEffect(() => {
    if (!membro) {
      return;
    }

    setIsLoading(true);

    new ListarMultasUseCase()
      .handle({ membroId: membro.id })
      .then(setMultas)
      .catch(() => setErro('Não foi possível carregar suas multas.'))
      .finally(() => setIsLoading(false));
  }, [membro]);

  // BUG-010: o estado local é marcado como "paga" antes da chamada à API
  // terminar (atualização otimista) e não existe nenhum rollback no catch
  // — se a requisição falhar, a multa continua aparecendo como paga na
  // tela mesmo sem ter sido paga de verdade.
  function marcarComoPaga(prev: Multa[], id: number): Multa[] {
    return prev.map((multa) =>
      multa.id === id ? { ...multa, status: 'paga', dataPagamento: new Date().toISOString() } : multa
    );
  }

  async function handlePagar(id: number) {
    setPagandoId(id);
    setErro(null);
    setMultas((prev) => marcarComoPaga(prev, id));

    try {
      await new PagarMultaUseCase().handle(id);
    } catch {
      setErro('Não foi possível confirmar o pagamento da multa.');
    } finally {
      setPagandoId(null);
    }
  }

  if (!membro) {
    return null;
  }

  return (
    <>
      <Header />
      <Container maxWidth="md" sx={{ py: 4 }}>
        <PageHeader titulo="Multas" subtitulo="Multas por atraso na devolução de livros" />

        {erro && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {erro}
          </Alert>
        )}

        {isLoading && <LoadingSpinner />}

        {!isLoading && multas.length === 0 && (
          <EmptyState titulo="Nenhuma multa" descricao="Você está em dia com a biblioteca." />
        )}

        {!isLoading && multas.length > 0 && (
          <List>
            {multas.map((multa) => (
              <ListItem
                key={multa.id}
                divider
                secondaryAction={
                  multa.status === 'pendente' ? (
                    <Button
                      variant="contained"
                      size="small"
                      disabled={pagandoId === multa.id}
                      onClick={() => handlePagar(multa.id)}
                    >
                      {pagandoId === multa.id ? 'Pagando...' : 'Pagar'}
                    </Button>
                  ) : (
                    <Chip label="Paga" color="success" size="small" />
                  )
                }
              >
                <ListItemText
                  primary={`R$ ${multa.valor.toFixed(2)}`}
                  secondary={`Empréstimo #${multa.emprestimoId}`}
                />
              </ListItem>
            ))}
          </List>
        )}
      </Container>
      <Footer />
    </>
  );
}
