import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import InboxOutlinedIcon from '@mui/icons-material/InboxOutlined';
import { ReactNode } from 'react';

type EmptyStateProps = {
  titulo: string;
  descricao?: string;
  acao?: ReactNode;
};

export function EmptyState({ titulo, descricao, acao }: EmptyStateProps) {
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
        color: 'text.secondary'
      }}
    >
      <InboxOutlinedIcon sx={{ fontSize: 48, mb: 1, opacity: 0.6 }} />
      <Typography variant="h6">{titulo}</Typography>
      {descricao && <Typography variant="body2">{descricao}</Typography>}
      {acao}
    </Box>
  );
}
