import Chip from '@mui/material/Chip';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import { useNavigate } from 'routing';
import { Categoria } from 'types';

type CategoryChipProps = {
  categoria: Categoria;
};

export function CategoryChip({ categoria }: CategoryChipProps) {
  const navigate = useNavigate();

  return (
    <Chip
      icon={<CategoryOutlinedIcon />}
      label={categoria.nome}
      clickable
      onClick={() => navigate(`/catalogo?categoriaId=${categoria.id}`)}
      sx={{ px: 1, py: 2.5, fontSize: 14 }}
    />
  );
}
