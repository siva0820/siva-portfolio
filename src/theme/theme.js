import { createTheme } from '@mui/material/styles';

const typography = {
  fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  h1: { fontWeight: 700 },
  h2: { fontWeight: 700 },
  h3: { fontWeight: 700 },
  h4: { fontWeight: 600 },
  h5: { fontWeight: 600 },
  h6: { fontWeight: 600 },
  button: { fontWeight: 600, textTransform: 'none' },
};

const shape = { borderRadius: 12 };

const componentOverrides = {
  MuiButton: {
    styleOverrides: {
      root: { borderRadius: 8 },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: { borderRadius: 16 },
    },
  },
  MuiAppBar: {
    styleOverrides: {
      root: { backdropFilter: 'blur(10px)' },
    },
  },
};

export const getTheme = (mode) =>
  createTheme({
    palette:
      mode === 'dark'
        ? {
            mode: 'dark',
            primary: { main: '#60a5fa' },
            secondary: { main: '#a78bfa' },
            background: {
              default: '#0a0e14',
              paper: '#111827',
            },
            text: {
              primary: '#e5e7eb',
              secondary: '#9ca3af',
            },
          }
        : {
            mode: 'light',
            primary: { main: '#1a56a0' },
            secondary: { main: '#7c3aed' },
            background: {
              default: '#ffffff',
              paper: '#f8fafc',
            },
            text: {
              primary: '#0f172a',
              secondary: '#475569',
            },
          },
    typography,
    shape,
    components: componentOverrides,
  });

export default getTheme;
