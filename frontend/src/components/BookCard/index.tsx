import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import { useNavigate } from 'routing';
import { Livro } from 'types';

type BookCardProps = {
  livro: Livro;
  autorNome?: string;
};

export function BookCard({ livro, autorNome }: BookCardProps) {
  const navigate = useNavigate();

  return (
    <Card>
      <CardActionArea onClick={() => navigate(`/catalogo/${livro.id}`)}>
        <Box
          sx={{
            height: 160,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: 'secondary.main',
            color: 'primary.contrastText'
          }}
        >
          <MenuBookIcon sx={{ fontSize: 48, opacity: 0.8 }} />
        </Box>
        <CardContent>
          <Typography variant="subtitle1" fontWeight={600} noWrap title={livro.titulo}>
            {livro.titulo}
          </Typography>
          {autorNome && (
            <Typography variant="body2" color="text.secondary" noWrap>
              {autorNome}
            </Typography>
          )}
          <Typography variant="caption" color="text.secondary">
            {livro.quantidadeDisponivel > 0
              ? `${livro.quantidadeDisponivel} disponível(is)`
              : 'Indisponível'}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
