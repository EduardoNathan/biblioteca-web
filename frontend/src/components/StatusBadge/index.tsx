import Chip from '@mui/material/Chip';
import { StatusEmprestimo } from 'types';

type StatusBadgeProps = {
  status: StatusEmprestimo;
};

const LABELS: Record<StatusEmprestimo, string> = {
  ativo: 'Ativo',
  atrasado: 'Atrasado',
  devolvido: 'Devolvido'
};

const CORES: Record<string, 'success' | 'error' | 'default'> = {
  ativo: 'success',
  atraso: 'error',
  devolvido: 'default'
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const cor = CORES[status] ?? 'success';

  return <Chip label={LABELS[status]} color={cor} size="small" />;
}
