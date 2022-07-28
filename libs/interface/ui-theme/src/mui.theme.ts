import { createTheme } from '@mui/material/styles';
import { red } from '@mui/material/colors';

declare module '@mui/material/styles' {
  interface BreakpointOverrides {
    xs: true; // removes the `xs` breakpoint
    sm: true;
    md: true;
    lg: true;
    xl: true;
    '2xl': true;
  }
}

export const muiTheme = createTheme({
  breakpoints: {
    unit: 'em',
    values: {
      // extra-small
      xs: 0,
      // small
      sm: 30,
      // medium
      md: 48,
      // large
      lg: 62,
      // extra-large
      xl: 80,

      '2xl': 96,
    },
  },
  spacing: 4,
  typography: {
    fontFamily:
      '-apple-system, BlinkMacSystemFont, avenir next, avenir, segoe ui, helvetica neue, helvetica, Cantarell, Ubuntu, roboto, noto, arial, sans-serif',
  },
  palette: {
    primary: {
      main: '#2093B2',
    },
    secondary: {
      main: '#001A2F',
      dark: '#001A2F',
    },
    error: {
      main: red.A400,
    },
  },
});
