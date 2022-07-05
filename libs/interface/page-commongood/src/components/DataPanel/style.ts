import { Box } from '@mui/material';
import { styled as muiStyled } from '@mui/material/styles';

export const DataPanelWrapper = muiStyled(Box)(({ theme }) => ({
  margin: '0 auto',
  position: 'relative',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  minHeight: '6rem',
  width: '100%',
  background: '#ffffff',
  border: '1px solid #e6e6e6',
  boxSizing: 'border-box',
  borderRadius: 12,
  zIndex: 1,
  [theme.breakpoints.up('lg')]: {
    gridTemplateColumns: 'repeat(4, 1fr)',
  },
}));
