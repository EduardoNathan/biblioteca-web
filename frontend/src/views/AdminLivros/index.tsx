'use client';

import { useEffect, useState } from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Chip from '@mui/material/Chip';
import EditIcon from '@mui/icons-material/Edit';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { toast } from 'react-toastify';

import { Header } from 'components/Header';
import { Footer } from 'components/Footer';
import { AdminSidebar } from 'components/AdminSidebar';
import { PageHeader } from 'components/PageHeader';
import { Button } from 'components/Button';
import { DataTable, DataTableColumn } from 'components/DataTable';
import { LoadingSpinner } from 'components/LoadingSpinner';

import { useNavigate } from 'routing';
import { useAppSelector } from 'store';

import { ListarLivrosUseCase } from 'use-cases/livros/listar-livros.use-case';
import { CriarLivroUseCase } from 'use-cases/livros/criar-livro.use-case';
import { AtualizarLivroUseCase } from 'use-cases/livros/atualizar-livro.use-case';
import { DeletarLivroUseCase } from 'use-cases/livros/deletar-livro.use-case';
import { ListarAutoresUseCase } from 'use-cases/autores/listar-autores.use-case';
import { ListarCategoriasUseCase } from 'use-cases/categorias/listar-categorias.use-case';
import { Autor, Categoria, Livro } from 'types';

import { LivroFormDialog, LivroFormValues } from 'views/AdminLivros/components/LivroFormDialog';

const ITENS_POR_PAGINA = 10;

export function AdminLivros() {
  const navigate = useNavigate();
  const membro = useAppSelector((state) => state.authentication.membro);

  const [livros, setLivros] = useState<Livro[]>([]);
  const [total, setTotal] = useState(0);
  const [paginaAtual, setPaginaAtual] = useState(1);
  const [autores, setAutores] = useState<Autor[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [dialogAberto, setDialogAberto] = useState(false);
  const [livroEmEdicao, setLivroEmEdicao] = useState<Livro | null>(null);

  useEffect(() => {
    if (!membro) {
      return;
    }

    if (membro.tipo !== 'admin') {
      navigate('/');
    }
  }, [membro, navigate]);

  function carregarLivros(pagina: number) {
    setIsLoading(true);

    return new ListarLivrosUseCase()
      .handle({ _page: pagina, _limit: ITENS_POR_PAGINA })
      .then(({ data, total: totalEncontrado }) => {
        setLivros(data);
        setTotal(totalEncontrado);
      })
      .catch(() => toast.error('Não foi possível carregar os livros.'))
      .finally(() => setIsLoading(false));
  }

  useEffect(() => {
    carregarLivros(paginaAtual);
  }, [paginaAtual]);

  useEffect(() => {
    new ListarAutoresUseCase().handle().then(({ data }) => setAutores(data));
    new ListarCategoriasUseCase().handle().then(setCategorias);
  }, []);

  function abrirCriacao() {
    setLivroEmEdicao(null);
    setDialogAberto(true);
  }

  function abrirEdicao(livro: Livro) {
    setLivroEmEdicao(livro);
    setDialogAberto(true);
  }

  async function handleSalvar(values: LivroFormValues) {
    try {
      if (livroEmEdicao) {
        await new AtualizarLivroUseCase().handle(livroEmEdicao.id, values);
        toast.success('Livro atualizado com sucesso.');
      } else {
        await new CriarLivroUseCase().handle({
          ...values,
          capaUrl: '',
          quantidadeDisponivel: values.quantidadeTotal
        });
        toast.success('Livro cadastrado com sucesso.');
      }

      setDialogAberto(false);
      carregarLivros(paginaAtual);
    } catch {
      toast.error('Não foi possível salvar o livro.');
    }
  }

  // IMP-007 ainda não implementada: a exclusão acontece direto ao clicar no
  // ícone, sem nenhum ConfirmDialog antes.
  //
  // BUG-014: a chamada de exclusão não é aguardada antes de disparar o
  // refetch da lista — às vezes o GET seguinte chega ao servidor antes do
  // DELETE terminar de fato, então o item excluído ainda aparece na tabela
  // até a página ser recarregada manualmente.
  function handleExcluir(id: number) {
    new DeletarLivroUseCase().handle(id);
    carregarLivros(paginaAtual);
  }

  const colunas: DataTableColumn<Livro>[] = [
    { header: 'Título', render: (livro) => livro.titulo },
    { header: 'Ano', render: (livro) => livro.anoPublicacao },
    {
      header: 'Disponibilidade',
      render: (livro) => (
        <Chip
          size="small"
          label={`${livro.quantidadeDisponivel}/${livro.quantidadeTotal}`}
          color={livro.quantidadeDisponivel > 0 ? 'success' : 'default'}
        />
      )
    },
    {
      header: 'Ações',
      align: 'right',
      render: (livro) => (
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 0.5 }}>
          <IconButton size="small" onClick={() => abrirEdicao(livro)} aria-label="Editar">
            <EditIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" onClick={() => handleExcluir(livro.id)} aria-label="Excluir">
            <DeleteOutlineIcon fontSize="small" />
          </IconButton>
        </Box>
      )
    }
  ];

  const totalPaginas = Math.max(1, Math.ceil(total / ITENS_POR_PAGINA));
  const numerosDePagina = Array.from({ length: totalPaginas }, (_, indice) => indice + 1);

  if (!membro || membro.tipo !== 'admin') {
    return null;
  }

  return (
    <>
      <Header />
      <Box sx={{ display: 'flex' }}>
        <AdminSidebar />
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <PageHeader
            titulo="Livros"
            subtitulo="Gerencie o acervo da biblioteca"
            acao={
              <Button variant="contained" onClick={abrirCriacao}>
                Novo livro
              </Button>
            }
          />

          {isLoading ? (
            <LoadingSpinner />
          ) : (
            <>
              <DataTable columns={colunas} rows={livros} getRowKey={(livro) => livro.id} />

              {/* IMP-006 ainda não implementada: essa paginação é uma
                  implementação própria, diferente da usada no Catálogo. */}
              <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 3 }}>
                {numerosDePagina.map((numero) => (
                  <Button
                    key={numero}
                    size="small"
                    variant={numero === paginaAtual ? 'contained' : 'outlined'}
                    onClick={() => setPaginaAtual(numero)}
                  >
                    {numero}
                  </Button>
                ))}
              </Box>
            </>
          )}
        </Container>
      </Box>
      <Footer />

      <LivroFormDialog
        open={dialogAberto}
        onClose={() => setDialogAberto(false)}
        onSubmit={handleSalvar}
        livro={livroEmEdicao}
        autores={autores}
        categorias={categorias}
      />
    </>
  );
}
