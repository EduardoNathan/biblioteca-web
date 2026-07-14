'use client';

import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import { useNavigate } from 'routing';
import { Header } from 'components/Header';
import { LoginForm } from 'views/Login/components/LoginForm';

export function Login() {
  const navigate = useNavigate();

  return (
    <>
      <Header />
      <Container maxWidth="xs" sx={{ py: 8 }}>
        <Paper sx={{ p: 4 }}>
          <LoginForm />
          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Typography variant="body2">
              Ainda não tem conta?{' '}
              <Link component="button" onClick={() => navigate('/cadastro')}>
                Cadastre-se
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </>
  );
}
