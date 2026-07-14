import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

export function Footer() {
  return (
    <Box component="footer" sx={{ borderTop: '1px solid', borderColor: 'divider', mt: 8, py: 3 }}>
      <Container maxWidth="lg">
        <Typography variant="body2" color="text.secondary" align="center">
          Biblioteca Web — projeto de estudos. Todos os dados são fictícios.
        </Typography>
      </Container>
    </Box>
  );
}
