'use client';

import { useMemo } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Badge from '@mui/material/Badge';
import IconButton from '@mui/material/IconButton';
import LocalLibraryIcon from '@mui/icons-material/LocalLibrary';
import BookmarksIcon from '@mui/icons-material/Bookmarks';
import { useNavigate } from 'routing';
import { useAppSelector } from 'store';
import { useReservations } from 'providers/reservations-context/use-reservations';
import { UserMenu } from 'components/UserMenu';

const LINKS = [
  { label: 'Catálogo', href: '/catalogo' },
  { label: 'Autores', href: '/autores' },
  { label: 'Categorias', href: '/categorias' }
];

export function Header() {
  const navigate = useNavigate();
  const isAuthenticated = useAppSelector((state) => state.authentication.isAuthenticated);
  const { livrosReservados } = useReservations();

  // BUG-005: o total de reservas é memoizado com um array de dependências
  // vazio, então esse valor fica "congelado" no primeiro render e não
  // acompanha as mudanças em `livrosReservados` (adicionar/remover livro).
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const totalReservas = useMemo(() => livrosReservados.length, []);

  return (
    <AppBar position="static" color="default" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 2 }}>
          <Box
            sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer' }}
            onClick={() => navigate('/')}
          >
            <LocalLibraryIcon color="primary" />
            <Typography variant="h6" fontWeight={700} color="primary">
              Biblioteca Web
            </Typography>
          </Box>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1, ml: 2 }}>
            {LINKS.map((link) => (
              <Button key={link.href} onClick={() => navigate(link.href)} color="inherit">
                {link.label}
              </Button>
            ))}
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          <IconButton onClick={() => navigate('/reservas')} aria-label="Reservas">
            <Badge badgeContent={totalReservas} color="primary">
              <BookmarksIcon />
            </Badge>
          </IconButton>

          {isAuthenticated ? (
            <UserMenu />
          ) : (
            <Button variant="contained" onClick={() => navigate('/login')}>
              Entrar
            </Button>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
}
