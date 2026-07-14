import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

type ErrorStateProps = {
  mensagem?: string;
};

export function ErrorState({
  mensagem = 'Não foi possível carregar os dados. Tente novamente mais tarde.'
}: ErrorStateProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        gap: 1,
        py: 6,
        color: 'error.main'
      }}
    >
      <ErrorOutlineIcon sx={{ fontSize: 48, mb: 1 }} />
      <Typography variant="body1">{mensagem}</Typography>
    </Box>
  );
}
