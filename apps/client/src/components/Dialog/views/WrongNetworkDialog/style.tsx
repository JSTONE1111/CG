import { IconButton, styled as muiStyled } from '@mui/material';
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
  top: 24px;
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

export const WarningIconWrapper = styled.div`
  width: 32px;
  height: 32px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 12px 0 0;
  border-radius: 50%;
  padding: 4px;
  background-color: rgba(235, 87, 87, 0.06);
  color: #eb5757;
`;

export const ModalDescription = styled.p`
  font-family: 'Avenir', sans-serif;
  font-size: 16px;
  line-height: 1.5;
  text-align: left;
  color: #001a2f;
  margin-top: 24px;
`;
