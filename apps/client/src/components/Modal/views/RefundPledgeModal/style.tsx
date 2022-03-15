import { IconButton, Button, styled as muiStyled, Box } from '@mui/material';
import styled from 'styled-components';
import MuiModal from '@mui/material/Modal';

export const Modal = muiStyled(MuiModal)`
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const ModalContent = styled.div`
  position: relative;
  width: 506px;
  display: flex;
  flex-direction: column;
  padding: 40px;
  border-radius: 24px;
  border: solid 1px #e5e5e5;
  background-color: #fff;
`;

export const CloseButton = muiStyled(IconButton)`
  position: absolute;
  top: 18px;
  right: 35px;
  transform: translate(0, 1rem);
  color: black;
`;

export const ModalTitle = styled.h2`
  font-family: 'Avenir', sans-serif;
  font-size: 24px;
  margin-top: 2px;
  font-weight: bold;
  text-align: left;
  color: #001a2f;
`;

export const ModalDescription = styled.p`
  font-family: 'Avenir', sans-serif;
  font-size: 16px;
  line-height: 1.5;
  text-align: left;
  color: #001a2f;
  margin-top: 24px;
`;

export const SubmitButton = muiStyled(Button)`
  padding: 0.5rem 4rem;
  font-family: 'Avenir', sans-serif;
  font-size: 1rem;
  font-weight: normal;
  font-stretch: normal;
  color: #ffffff;
  background: #00bacf;
  text-transform: none;
  border-radius: 0.5rem;
`;

export const InfoField = styled.div``;

export const InfoFieldLabel = styled.div`
  font-family: 'Avenir', sans-serif;
  font-size: 16px;
  font-weight: 500;
  text-align: left;
  color: #001a2f;
  margin-bottom: 8px;
`;

export const InfoFieldValueBox = styled(Box)`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-radius: 8px;
  border: solid 1px #9db6ca;
  background-color: #ebf2f7;
`;

export const InfoFieldValue = styled.div`
  font-family: 'Avenir', sans-serif;
  font-size: 16px;
  color: #001a2f;
  height: 22px;
  line-height: 1.5;
  text-align: left;
`;

export const InfoFieldValueSuffix = styled.div`
  font-family: 'Avenir', sans-serif;
  text-align: left;
  line-height: 1.57;
  font-size: 14px;
  font-weight: 500;
  text-align: left;
  color: rgba(0, 26, 47, 0.4);
`;
