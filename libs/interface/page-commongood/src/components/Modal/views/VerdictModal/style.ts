import styled from 'styled-components';
import {
  Box,
  Button,
  FormLabel,
  Modal,
  TextField as MuiTextField,
} from '@mui/material';
import { styled as muiStyled } from '@mui/material/styles';

export const VerdictModal = muiStyled(Modal)`
  margin-top: 10rem !important;
  margin: auto;
  width: fit-content;
`;

export const CloseButton = muiStyled(Button)`
  && {
    position: absolute;
    top: 0;
    right: 0;
    transform: translate(0, 1rem);
    color: black;
  }
`;

export const ModalGutter = styled.div`
  padding: 2.5rem;
`;

export const ModalContent = styled.div`
  width: 100%;
  background-color: #ffffff;
  border-radius: 1.5rem;
  border: solid 1px #e5e5e5;
  overflow: hidden;

  font-family: 'Avenir', sans-serif;
`;

export const ModalTitle = styled.h2`
  margin-left: 0.5rem;
  font-family: 'Avenir', sans-serif;
  font-style: normal;
  font-weight: bold;
  font-size: 1.8rem;
  line-height: 1.8rem;
  color: #001a2f;
  text-transform: capitalize;
`;

export const JudgementForm = styled.form`
  display: grid;
  grid-template-rows: repeat(5, min-content);
  gap: 1.5rem;
  padding: 1.5rem 0 0;
`;

export const ExplanationText = styled.div`
  max-width: 33rem;
  font-family: 'Avenir', sans-serif;
  font-style: normal;
  font-weight: normal;
  font-size: 1rem;
  line-height: 1.5rem;
  color: #001a2f;
  flex: none;
  order: 0;
  align-self: stretch;
  flex-grow: 0;
`;

export const Label = muiStyled(FormLabel)(({ theme }) => ({
  fontSize: theme.typography.pxToRem(16),
  fontWeight: 500,
  lineHeight: 1.5,
  textAlign: 'left',
  color: theme.palette.secondary.dark,
}));

export const TextField = muiStyled(MuiTextField)`
  && {
    & .MuiOutlinedInput-root {
      border-radius: 0.5rem;
    }
    & .MuiInputBase-input {
      height: 2.6rem;
      width: 33rem;
      box-sizing: border-box;
    }
  }
`;

export const JudgementButtons = styled.div``;

export const RejectButton = muiStyled(Button)`
  && {
    font-family: 'Avenir', sans-serif;
    font-size: 1rem;
    font-weight: normal;
    font-stretch: normal;
    font-style: normal;
    line-height: 1.75;
    letter-spacing: normal;
    text-align: left;
    text-transform: none;
    color: var(--common-dark-blue);
  }
`;

export const ApproveButton = muiStyled(RejectButton)`
  && {
    margin-right: 0.8rem;
    background: rgba(0, 186, 207, 0.12);

    & .MuiButton-startIcon {
      color: #00bacf;
    }
  }
`;

export const SubmitRow = styled.div`
  display: grid;
  grid-template-columns: 0.6fr 0.4fr;
  gap: 0.875rem;
`;

export const Warning = styled.div``;
export const SubmitButton = muiStyled(Button)`
  && {
    padding: 0 0.8rem;
    font-family: 'Avenir', sans-serif;
    font-size: 1rem;
    font-weight: normal;
    font-stretch: normal;
    color: #ffffff;
    background: #00bacf;
    text-transform: none;
    border-radius: 0.5rem;
  }
`;
