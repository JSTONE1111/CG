import styled from 'styled-components';
import { Button, Modal } from '@mui/material';

export const NewCaseModal = styled(Modal)`
  margin-top: 10rem !important;
  margin: auto;
  width: fit-content;
`;

export const CloseButton = styled(Button)`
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
  /* height: 100%; */
  background-color: #ffffff;
  border-radius: 24px;
  border: solid 1px #e5e5e5;
  overflow: hidden;
`;

export const ModalTitle = styled.h2`
  margin-left: 0.5rem;
  font-family: 'Avenir', sans-serif;
  font-style: normal;
  font-weight: bold;
  font-size: 1.8rem;
  line-height: 1.8rem;
  color: #001a2f;
`;
export const ButtonRow = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  column-gap: 1.5rem;
  padding: 2.5rem 6rem 4.75rem;
`;

type ButtonProps = {
  $iconColor: string;
};

export const IconButton = styled(Button)<ButtonProps>`
  && {
    width: 160px;
    height: 160px;
    flex-grow: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 12px;
    padding: 12px 32px;
    border-radius: 8px !important;
    box-shadow: 0 1px 9px 0 rgba(11, 3, 48, 0.06);
    border: solid 1px #828282;
    background-color: #fff;
    text-transform: none;

    font-family: 'Avenir', sans-serif;
    font-size: 1rem;
    font-weight: normal;
    font-stretch: normal;
    font-style: normal;
    line-height: 1.75;
    letter-spacing: normal;
    text-align: left;
    color: var(--common-dark-blue);

    & .MuiButton-startIcon {
      margin: 0;
      color: ${(props) => props.$iconColor};
    }
  }
`;
