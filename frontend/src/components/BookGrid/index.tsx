import Grid from '@mui/material/Grid';
import { Livro } from 'types';
import { BookCard } from 'components/BookCard';

type BookGridProps = {
  livros: Livro[];
  autorNomePorId?: Record<number, string>;
};

export function BookGrid({ livros, autorNomePorId }: BookGridProps) {
  return (
    <Grid container spacing={2}>
      {livros.map((livro) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={livro.id}>
          <BookCard livro={livro} autorNome={autorNomePorId?.[livro.autorId]} />
        </Grid>
      ))}
    </Grid>
  );
}
