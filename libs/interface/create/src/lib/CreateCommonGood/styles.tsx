import { Typography, TextField as MuiTextField } from '@mui/material';
import styled from 'styled-components';
import { styled as muiStyled } from '@mui/material/styles';
import { LoadingButton } from '@mui/lab';

export const TitleHeader = muiStyled(Typography)(() => ({
  fontFamily: 'Helvetica Neue',
  fontWeight: '500',
  fontSize: '20px',
  lineHeight: 1.2,
  textAlign: 'center',
  margin: '32px 0 64px',
}));

export const FormSectionTitle = muiStyled(Typography)(({ theme }) => ({
  fontFamily: 'Helvetica Neue',
  fontStyle: 'normal',
  fontWeight: '500',
  fontSize: '14px',
  lineHeight: 1.2,
  color: theme.palette.primary.main,
  marginBottom: '32px',
}));

export const FormSectionTitleExtra = muiStyled('span')(() => ({
  color: '#C4C4C4',
  fontWeight: 400,
}));

export const LinkButton = muiStyled(Typography)(() => ({
  fontStyle: 'normal',
  fontWeight: '500',
  fontSize: '14px',
  textDecorationLine: 'underline',
  color: '#000000',
  cursor: 'pointer',
}));

export const TaCharacterCount = muiStyled(Typography)(() => ({
  fontStyle: 'normal',
  fontWeight: '300',
  fontSize: '14px',
  color: '#C4C4C4',
  position: 'absolute',
  right: '16px',
  top: '5px',
}));

export const MainImagePreview = styled.img({
  aspectRatio: '576 / 338',
  objectFit: 'cover',
  objectPosition: 'center',
});

export const SubmitButton = muiStyled(LoadingButton)(() => ({
  padding: '8px 16px',
  width: '136px',
  height: '40px',
  background: '#000000',
  borderRadius: '40px',
  '&:hover': {
    background: '#0A0A0A',
  },
}));

export const TextField = muiStyled(MuiTextField)(() => ({
  '.MuiInputBase-multiline': {
    paddingTop: '24px',
  },
}));
