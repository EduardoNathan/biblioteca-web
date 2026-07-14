'use client';

import { useState } from 'react';
import { addDays } from 'date-fns';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import TextField from '@mui/material/TextField';
import Alert from '@mui/material/Alert';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

import { Header } from 'components/Header';
import { Footer } from 'components/Footer';
import { PageHeader } from 'components/PageHeader';
import { Button } from 'components/Button';
import { EmptyState } from 'components/EmptyState';

import { useNavigate } from 'routing';
import { useAppSelector } from 'store';
import { useReservations } from 'providers/reservations-context/use-reservations';

import { ObterLivroUseCase } from 'use-cases/livros/obter-livro.use-case';
import { AtualizarLivroUseCase } from 'use-cases/livros/atualizar-livro.use-case';
import { CriarEmprestimoUseCase } from 'use-cases/emprestimos/criar-emprestimo.use-case';
import { Livro } from 'types';

const PRAZO_EMPRESTIMO_EM_DIAS = 14;

// REF-002 (ainda não implementado): toda a lógica de validação, cálculo de
// prazos, chamadas de API, tratamento de erro e navegação vive dentro deste
// componente. A extração para um hook `useConfirmarEmprestimo` é trabalho
// futuro do backlog.
export function ConfirmarEmprestimo() {
  const navigate = useNavigate();
  const membro = useAppSelector((state) => state.authentication.membro);
  const { livrosReservados, limparReservas } = useReservations();

  const [dataRetirada, setDataRetirada] = useState(() => new Date().toISOString().slice(0, 10));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [concluido, setConcluido] = useState(false);

  async function criarEmprestimoParaLivro(livro: Livro, dataEmprestimo: Date, dataPrevistaDevolucao: Date) {
    const livroAtual = await new ObterLivroUseCase().handle(livro.id);

    if (livroAtual.quantidadeDisponivel <= 0) {
      // O ideal seria propagar essa falha para quem chamou (rejeitar a
      // promise) para que pudesse ser distinguida das que deram certo, mas
      // aqui a função simplesmente retorna — o item fica "perdido" sem
      // ninguém perceber.
      return;
    }

    await new CriarEmprestimoUseCase().handle({
      membroId: membro!.id,
      livroId: livro.id,
      dataEmprestimo: dataEmprestimo.toISOString(),
      dataPrevistaDevolucao: dataPrevistaDevolucao.toISOString()
    });

    await new AtualizarLivroUseCase().handle(livro.id, {
      quantidadeDisponivel: livroAtual.quantidadeDisponivel - 1
    });
  }

  async function handleConfirmar() {
    if (!membro) {
      setErro('Você precisa estar logado para confirmar um empréstimo.');
      return;
    }

    if (!dataRetirada) {
      setErro('Selecione a data de retirada.');
      return;
    }

    setIsSubmitting(true);
    setErro(null);

    const dataEmprestimo = new Date(`${dataRetirada}T12:00:00`);
    const dataPrevistaDevolucao = addDays(dataEmprestimo, PRAZO_EMPRESTIMO_EM_DIAS);

    try {
      // BUG-012: Promise.all rejeita (ou "sucede") em bloco — nenhum dos
      // resultados individuais é inspecionado depois, então não há como
      // saber aqui quais livros realmente viraram empréstimo e quais
      // ficaram indisponíveis nesse meio tempo.
      await Promise.all(
        livrosReservados.map((livro) =>
          criarEmprestimoParaLivro(livro, dataEmprestimo, dataPrevistaDevolucao)
        )
      );

      limparReservas();
      setConcluido(true);
    } catch {
      setErro('Não foi possível confirmar o empréstimo. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  }

  if (concluido) {
    return (
      <>
        <Header />
        <Container maxWidth="sm" sx={{ py: 8, textAlign: 'center' }}>
          <CheckCircleOutlineIcon color="success" sx={{ fontSize: 64, mb: 2 }} />
          <Typography variant="h5" fontWeight={600} gutterBottom>
            Empréstimo confirmado!
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Seus livros já estão reservados para retirada.
          </Typography>
          <Button variant="contained" onClick={() => navigate('/emprestimos')}>
            Ver meus empréstimos
          </Button>
        </Container>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <Container maxWidth="sm" sx={{ py: 4 }}>
        <PageHeader titulo="Confirmar empréstimo" />

        {livrosReservados.length === 0 ? (
          <EmptyState
            titulo="Nenhum livro na lista"
            descricao="Volte ao catálogo e adicione livros antes de confirmar."
          />
        ) : (
          <>
            <List>
              {livrosReservados.map((livro) => (
                <ListItem key={livro.id} divider>
                  <ListItemText primary={livro.titulo} />
                </ListItem>
              ))}
            </List>

            <Box sx={{ my: 3 }}>
              <TextField
                label="Data de retirada"
                type="date"
                fullWidth
                value={dataRetirada}
                onChange={(event) => setDataRetirada(event.target.value)}
                InputLabelProps={{ shrink: true }}
              />
              <Typography variant="caption" color="text.secondary">
                A devolução deve ocorrer em até {PRAZO_EMPRESTIMO_EM_DIAS} dias após a retirada.
              </Typography>
            </Box>

            {erro && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {erro}
              </Alert>
            )}

            <Button
              variant="contained"
              size="large"
              fullWidth
              disabled={isSubmitting}
              onClick={handleConfirmar}
            >
              {isSubmitting ? 'Confirmando...' : 'Confirmar empréstimo'}
            </Button>
          </>
        )}
      </Container>
      <Footer />
    </>
  );
}
