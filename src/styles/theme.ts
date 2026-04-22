'use client';

import { createTheme } from '@mui/material/styles';
import { brandColors } from '@/utils/colors';

const theme = createTheme({
  palette: {
    primary: {
      main: brandColors.primary,
      light: brandColors.secondary,
      dark: '#E05500',
    },
    secondary: {
      main: brandColors.secondary,
      light: brandColors.accent,
      dark: brandColors.primary,
    },
    error: {
      main: '#DC2626',
    },
    warning: {
      main: brandColors.accent,
    },
    success: {
      main: '#10B981',
    },
    background: {
      default: brandColors.bg,
      paper: brandColors.surface,
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        size: 'small',
      },
    },
  },
});

export default theme;
