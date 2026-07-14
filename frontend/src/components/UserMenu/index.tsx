'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import MenuItem from '@mui/material/MenuItem';
import ButtonBase from '@mui/material/ButtonBase';
import { useNavigate } from 'routing';
import { useAppDispatch, useAppSelector } from 'store';
import { logout } from 'store/authentication/authenticationSlice';

// BUG-011: o dropdown é montado com um <Box> condicional customizado em vez
// do componente <Menu> do MUI, então não existe o comportamento nativo de
// fechar ao clicar fora / pressionar Esc — só fecha ao escolher uma opção.
export function UserMenu() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const membro = useAppSelector((state) => state.authentication.membro);

  if (!membro) {
    return null;
  }

  const iniciais = membro.nome
    .split(' ')
    .slice(0, 2)
    .map((parte) => parte[0]?.toUpperCase())
    .join('');

  function irPara(rota: string) {
    setOpen(false);
    navigate(rota);
  }

  function sair() {
    setOpen(false);
    dispatch(logout());
    navigate('/');
  }

  return (
    <Box sx={{ position: 'relative' }}>
      <ButtonBase
        onClick={() => setOpen((prev) => !prev)}
        sx={{ borderRadius: '50%' }}
        aria-label="Menu do usuário"
      >
        <Avatar sx={{ bgcolor: 'secondary.main', width: 36, height: 36 }}>{iniciais}</Avatar>
      </ButtonBase>

      {open && (
        <Paper
          elevation={4}
          sx={{
            position: 'absolute',
            right: 0,
            top: 44,
            minWidth: 200,
            zIndex: 20,
            py: 1
          }}
        >
          <Box sx={{ px: 2, py: 1 }}>
            <Typography variant="subtitle2" noWrap>
              {membro.nome}
            </Typography>
            <Typography variant="caption" color="text.secondary" noWrap>
              {membro.email}
            </Typography>
          </Box>
          <MenuItem onClick={() => irPara('/perfil')}>Perfil</MenuItem>
          <MenuItem onClick={() => irPara('/emprestimos')}>Meus Empréstimos</MenuItem>
          <MenuItem onClick={() => irPara('/multas')}>Multas</MenuItem>
          <MenuItem onClick={sair}>Sair</MenuItem>
        </Paper>
      )}
    </Box>
  );
}
