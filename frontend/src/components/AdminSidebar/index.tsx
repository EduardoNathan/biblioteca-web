'use client';

import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import PeopleIcon from '@mui/icons-material/People';
import { useLocation, useNavigate } from 'routing';

const ITENS = [
  { label: 'Livros', href: '/admin/livros', icon: <MenuBookIcon /> },
  { label: 'Membros', href: '/admin/membros', icon: <PeopleIcon /> }
];

export function AdminSidebar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <Box sx={{ width: 220, borderRight: '1px solid', borderColor: 'divider', flexShrink: 0 }}>
      <List>
        {ITENS.map((item) => (
          <ListItemButton
            key={item.href}
            selected={pathname?.startsWith(item.href)}
            onClick={() => navigate(item.href)}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
}
