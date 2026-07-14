'use client';

import Container from '@mui/material/Container';

import { Header } from 'components/Header';
import { Footer } from 'components/Footer';
import { PageHeader } from 'components/PageHeader';
import { EmptyState } from 'components/EmptyState';

// FEAT-006/FEAT-007 ainda não implementadas: a funcionalidade de
// favoritos não está conectada de verdade, então esta tela é só estática.
export function Favoritos() {
  return (
    <>
      <Header />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <PageHeader titulo="Meus favoritos" />
        <EmptyState titulo="Você ainda não tem favoritos" />
      </Container>
      <Footer />
    </>
  );
}
