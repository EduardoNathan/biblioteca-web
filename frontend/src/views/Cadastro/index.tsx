'use client';

import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import { Header } from 'components/Header';
import { CadastroForm } from 'views/Cadastro/components/CadastroForm';

export function Cadastro() {
  return (
    <>
      <Header />
      <Container maxWidth="xs" sx={{ py: 8 }}>
        <Paper sx={{ p: 4 }}>
          <CadastroForm />
        </Paper>
      </Container>
    </>
  );
}
