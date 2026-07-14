'use client';

import { useEffect, useState } from 'react';
import Container from '@mui/material/Container';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';

import { Header } from 'components/Header';
import { Footer } from 'components/Footer';
import { PageHeader } from 'components/PageHeader';
import { StatusBadge } from 'components/StatusBadge';
import { LoadingSpinner } from 'components/LoadingSpinner';

import { useNavigate } from 'routing';
import { useAppSelector } from 'store';
import { ListarEmprestimosUseCase } from 'use-cases/emprestimos/listar-emprestimos.use-case';
import { ObterLivroUseCase } from 'use-cases/livros/obter-livro.use-case';
import { Emprestimo, StatusEmprestimo } from 'types';

const ABAS: { label: string; status: StatusEmprestimo }[] = [
  { label: 'Ativos', status: 'ativo' },
  { label: 'Atrasados', status: 'atrasado' },
  { label: 'Devolvidos', status: 'devolvido' }
];

export function MeusEmprestimos() {
  const navigate = useNavigate();
  const membro = useAppSelector((state) => state.authentication.membro);

  const [abaAtiva, setAbaAtiva] = useState(0);
  const [emprestimos, setEmprestimos] = useState<Emprestimo[]>([]);
  const [titulosPorLivroId, setTitulosPorLivroId] = useState<Record<number, string>>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!membro) {
      return;
    }

    setIsLoading(true);

    new ListarEmprestimosUseCase()
      .handle({ membroId: membro.id, status: ABAS[abaAtiva].status })
      .then(async (lista) => {
        setEmprestimos(lista);

        const livrosCarregados = await Promise.all(
          lista.map((emprestimo) => new ObterLivroUseCase().handle(emprestimo.livroId))
        );

        setTitulosPorLivroId((prev) => {
          const novo = { ...prev };
          livrosCarregados.forEach((livro) => {
            novo[livro.id] = livro.titulo;
          });
          return novo;
        });
      })
      // console.log deixado para debugar problemas de carregamento durante o desenvolvimento
      .catch((erro) => console.log('erro ao carregar empréstimos', erro))
      .finally(() => setIsLoading(false));
  }, [membro, abaAtiva]);

  if (!membro) {
    return (
      <>
        <Header />
        <Container maxWidth="md" sx={{ py: 4 }}>
          <Typography>Faça login para ver seus empréstimos.</Typography>
        </Container>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <Container maxWidth="md" sx={{ py: 4 }}>
        <PageHeader titulo="Meus empréstimos" />

        <Tabs value={abaAtiva} onChange={(_event, valor) => setAbaAtiva(valor)} sx={{ mb: 2 }}>
          {ABAS.map((aba) => (
            <Tab key={aba.status} label={aba.label} />
          ))}
        </Tabs>

        {isLoading && <LoadingSpinner />}

        {!isLoading && emprestimos.length === 0 && (
          // IMP-004 ainda não implementado: aqui deveria existir um
          // EmptyState ilustrado — por enquanto é só um texto simples.
          <Typography color="text.secondary">nenhum resultado</Typography>
        )}

        {!isLoading && emprestimos.length > 0 && (
          <List>
            {emprestimos.map((emprestimo) => (
              <ListItemButton
                key={emprestimo.id}
                divider
                onClick={() => navigate(`/emprestimos/${emprestimo.id}`)}
              >
                <ListItemText
                  primary={titulosPorLivroId[emprestimo.livroId] ?? `Livro #${emprestimo.livroId}`}
                  secondary={`Devolução prevista: ${new Date(
                    emprestimo.dataPrevistaDevolucao
                  ).toLocaleDateString('pt-BR')}`}
                />
                <StatusBadge status={emprestimo.status} />
              </ListItemButton>
            ))}
          </List>
        )}
      </Container>
      <Footer />
    </>
  );
}
