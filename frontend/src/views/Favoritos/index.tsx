'use client';

import Container from '@mui/material/Container';

import { Header } from 'components/Header';
import { Footer } from 'components/Footer';
import { PageHeader } from 'components/PageHeader';
import { EmptyState } from 'components/EmptyState';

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
