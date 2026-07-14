'use client';

import { useEffect, useState } from 'react';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { toast } from 'react-toastify';

import { Header } from 'components/Header';
import { Footer } from 'components/Footer';
import { PageHeader } from 'components/PageHeader';
import { StatusBadge } from 'components/StatusBadge';
import { Button } from 'components/Button';
import { LoadingSpinner } from 'components/LoadingSpinner';
import { ErrorState } from 'components/ErrorState';

import { ObterEmprestimoUseCase } from 'use-cases/emprestimos/obter-emprestimo.use-case';
import { DevolverEmprestimoUseCase } from 'use-cases/emprestimos/devolver-emprestimo.use-case';
import { ObterLivroUseCase } from 'use-cases/livros/obter-livro.use-case';
import { AtualizarLivroUseCase } from 'use-cases/livros/atualizar-livro.use-case';
import { Emprestimo, Livro } from 'types';

type EmprestimoDetalheProps = {
  emprestimoId: string;
};

export function EmprestimoDetalhe({ emprestimoId }: EmprestimoDetalheProps) {
  const [emprestimo, setEmprestimo] = useState<Emprestimo | null>(null);
  const [livro, setLivro] = useState<Livro | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [isDevolvendo, setIsDevolvendo] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    setErro(null);

    new ObterEmprestimoUseCase()
      .handle(emprestimoId)
      .then(async (encontrado) => {
        setEmprestimo(encontrado);
        const livroEncontrado = await new ObterLivroUseCase().handle(encontrado.livroId);
        setLivro(livroEncontrado);
      })
      .catch(() => setErro('Não foi possível carregar este empréstimo.'))
      .finally(() => setIsLoading(false));
  }, [emprestimoId]);

  async function handleDevolver() {
    if (!emprestimo || !livro) {
      return;
    }

    setIsDevolvendo(true);

    try {
      const atualizado = await new DevolverEmprestimoUseCase().handle(emprestimo.id);
      await new AtualizarLivroUseCase().handle(livro.id, {
        quantidadeDisponivel: livro.quantidadeDisponivel + 1
      });

      setEmprestimo(atualizado);
      toast.success('Empréstimo marcado como devolvido.');
    } catch {
      toast.error('Não foi possível marcar como devolvido.');
    } finally {
      setIsDevolvendo(false);
    }
  }

  if (isLoading) {
    return (
      <>
        <Header />
        <Container maxWidth="sm" sx={{ py: 4 }}>
          <LoadingSpinner />
        </Container>
        <Footer />
      </>
    );
  }

  if (erro || !emprestimo || !livro) {
    return (
      <>
        <Header />
        <Container maxWidth="sm" sx={{ py: 4 }}>
          <ErrorState mensagem={erro ?? 'Empréstimo não encontrado.'} />
        </Container>
        <Footer />
      </>
    );
  }

  // BUG-008: `toLocaleDateString` converte a data ISO (UTC) para o fuso
  // horário local do navegador antes de formatar — em fusos negativos isso
  // pode exibir um dia a menos do que a data prevista realmente armazenada.
  const dataPrevista = new Date(emprestimo.dataPrevistaDevolucao).toLocaleDateString('pt-BR');
  const dataEmprestimo = new Date(emprestimo.dataEmprestimo).toLocaleDateString('pt-BR');

  return (
    <>
      <Header />
      <Container maxWidth="sm" sx={{ py: 4 }}>
        <PageHeader titulo="Detalhe do empréstimo" />

        <Paper sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6">{livro.titulo}</Typography>
            <StatusBadge status={emprestimo.status} />
          </Box>

          <Typography variant="body2" color="text.secondary">
            Data do empréstimo: {dataEmprestimo}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Devolução prevista: {dataPrevista}
          </Typography>

          {emprestimo.status !== 'devolvido' && (
            <Button variant="contained" onClick={handleDevolver} disabled={isDevolvendo}>
              {isDevolvendo ? 'Marcando...' : 'Marcar como devolvido'}
            </Button>
          )}
        </Paper>
      </Container>
      <Footer />
    </>
  );
}
