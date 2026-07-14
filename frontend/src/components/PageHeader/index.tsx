import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { ReactNode } from 'react';

type PageHeaderProps = {
  titulo: string;
  subtitulo?: string;
  acao?: ReactNode;
};

export function PageHeader({ titulo, subtitulo, acao }: PageHeaderProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 2,
        mb: 3
      }}
    >
      <Box>
        <Typography variant="h4" component="h1">
          {titulo}
        </Typography>
        {subtitulo && (
          <Typography variant="body1" color="text.secondary">
            {subtitulo}
          </Typography>
        )}
      </Box>
      {acao}
    </Box>
  );
}
