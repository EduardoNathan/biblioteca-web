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

// BUG-015: a chave usada para "atrasado" está errada ('atraso' em vez de
// 'atrasado'), então o status atrasado cai no fallback verde de "ativo".
const CORES: Record<string, 'success' | 'error' | 'default'> = {
  ativo: 'success',
  atraso: 'error',
  devolvido: 'default'
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const cor = CORES[status] ?? 'success';

  return <Chip label={LABELS[status]} color={cor} size="small" />;
}
