import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#5C3D2E',
      contrastText: '#FFFFFF'
    },
    secondary: {
      main: '#B08968'
    },
    background: {
      default: '#F7F3EE',
      paper: '#FFFFFF'
    },
    success: {
      main: '#2E7D32'
    },
    warning: {
      main: '#ED6C02'
    },
    error: {
      main: '#C62828'
    }
  },
  typography: {
    fontFamily: 'var(--font-roboto), Roboto, Arial, sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 600 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 }
  },
  shape: {
    borderRadius: 10
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true
      },
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 10px rgba(0,0,0,0.06)'
        }
      }
    }
  }
});
