'use client';

import { useEffect, useState } from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import { apiClient } from 'config/services/api-client';

import { Header } from 'components/Header';
import { Footer } from 'components/Footer';
import { AdminSidebar } from 'components/AdminSidebar';
import { PageHeader } from 'components/PageHeader';
import { DataTable, DataTableColumn } from 'components/DataTable';
import { LoadingSpinner } from 'components/LoadingSpinner';
import { ErrorState } from 'components/ErrorState';

import { useNavigate } from 'routing';
import { useAppSelector } from 'store';
import { Membro } from 'types';

export function AdminMembros() {
  const navigate = useNavigate();
  const membroLogado = useAppSelector((state) => state.authentication.membro);

  const [membros, setMembros] = useState<Membro[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    if (!membroLogado) {
      return;
    }

    if (membroLogado.tipo !== 'admin') {
      navigate('/');
    }
  }, [membroLogado, navigate]);

  useEffect(() => {
    // Listagem de membros não tem um domínio próprio de use-cases além de
    // obter/atualizar um único membro — para a listagem do admin usamos o
    // apiClient direto mesmo.
    apiClient
      .get<Membro[]>('/membros')
      .then(({ data }) => setMembros(data))
      .catch(() => setErro('Não foi possível carregar os membros.'))
      .finally(() => setIsLoading(false));
  }, []);

  const colunas: DataTableColumn<Membro>[] = [
    { header: 'Nome', render: (membro) => membro.nome },
    { header: 'E-mail', render: (membro) => membro.email },
    { header: 'Telefone', render: (membro) => membro.telefone },
    {
      header: 'Tipo',
      render: (membro) => (
        <Chip
          size="small"
          label={membro.tipo === 'admin' ? 'Administrador' : 'Comum'}
          color={membro.tipo === 'admin' ? 'primary' : 'default'}
        />
      )
    }
  ];

  if (!membroLogado || membroLogado.tipo !== 'admin') {
    return null;
  }

  return (
    <>
      <Header />
      <Box sx={{ display: 'flex' }}>
        <AdminSidebar />
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <PageHeader titulo="Membros" subtitulo="Membros cadastrados na biblioteca" />

          {isLoading && <LoadingSpinner />}
          {!isLoading && erro && <ErrorState mensagem={erro} />}
          {!isLoading && !erro && (
            <DataTable columns={colunas} rows={membros} getRowKey={(membro) => membro.id} />
          )}
        </Container>
      </Box>
      <Footer />
    </>
  );
}
