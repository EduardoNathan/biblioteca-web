'use client';

import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { Button } from 'components/Button';
import { useNavigate } from 'routing';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <Container maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
      <Box>
        <Typography variant="h2" fontWeight={700} color="primary">
          404
        </Typography>
        <Typography variant="h6" sx={{ mb: 3 }}>
          Página não encontrada
        </Typography>
        <Button variant="contained" onClick={() => navigate('/')}>
          Voltar para o início
        </Button>
      </Box>
    </Container>
  );
}
