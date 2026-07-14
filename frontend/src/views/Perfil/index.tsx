'use client';

import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';

import { Header } from 'components/Header';
import { Footer } from 'components/Footer';
import { PageHeader } from 'components/PageHeader';
import { PerfilForm } from 'views/Perfil/components/PerfilForm';
import { useAppSelector } from 'store';

export function Perfil() {
  const membro = useAppSelector((state) => state.authentication.membro);

  if (!membro) {
    return (
      <>
        <Header />
        <Container maxWidth="sm" sx={{ py: 4 }}>
          <Typography>Faça login para acessar seu perfil.</Typography>
        </Container>
        <Footer />
      </>
    );
  }

  const iniciais = membro.nome
    .split(' ')
    .slice(0, 2)
    .map((parte) => parte[0]?.toUpperCase())
    .join('');

  return (
    <>
      <Header />
      <Container maxWidth="sm" sx={{ py: 4 }}>
        <PageHeader titulo="Meu perfil" />

        <Paper sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
            <Avatar sx={{ width: 64, height: 64, bgcolor: 'primary.main', fontSize: 24 }}>
              {iniciais}
            </Avatar>
            <Box>
              <Typography variant="h6">{membro.nome}</Typography>
              <Typography variant="body2" color="text.secondary">
                {membro.email}
              </Typography>
            </Box>
          </Box>

          <PerfilForm membro={membro} />
        </Paper>
      </Container>
      <Footer />
    </>
  );
}
