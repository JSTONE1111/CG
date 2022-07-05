import styled from 'styled-components';
import {
  styled as muiStyled,
  Button as MuiButton,
  Modal,
  ToggleButton,
} from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { TextFieldElement } from 'react-hook-form-mui';
import ToggleButtonGroupElement from '../../../ReactHookFormMui/ToggleButtonGroupElement';

export const PledgeModal = styled(Modal)`
  && {
    position: absolute;
    width: 83%;
    height: 65%;
    left: 10%;
    top: 14%;
  }
`;
export const ModalContent = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row wrap;
  border-radius: 24px;
  overflow: hidden;

  > * {
    flex: 1 100%;
  }
`;
export const ModalLeftPanel = styled.div`
  && {
    flex: 3;
    background: #f8fafb;
  }
`;
export const ModalSeparator = styled.div`
  && {
    flex: 0;
    border: 1px solid #e5e5e5;
    transform: rotate(-180deg);
  }
`;
export const ModalRightPanel = styled.div`
  && {
    flex: 2;
    background: #ffffff;
  }
`;
export const CloseButton = styled(MuiButton)`
  /* position: absolute; */
  top: 0;
  right: -100%;
  width: 1.125rem;
  height: 1.125rem;
  background: #efffff;
  transform: translate(-3.75rem, 1.25rem);
`;
export const ModalGutter = styled.div`
  && {
    padding: 3rem;
  }
`;
export const PledgeFrame = styled.div`
  && {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: 0px;
  }
`;
export const PledgeHeader = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
`;
export const PledgeKey = styled.h2`
  margin-left: 0.5rem;
  font-family: 'Avenir', sans-serif;
  font-style: normal;
  font-weight: bold;
  font-size: 1.8rem;
  line-height: 1.8rem;
  color: #001a2f;
`;
export const PledgeAmountFrame = styled.div`
  && {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: 0px;
  }
`;
export const AmountLabelWrapper = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-top: 2rem;
  height: 1.5rem;
`;
export const AmountLabel = styled.p`
  margin-right: 0.5rem;
  margin-top: 0;

  font-family: 'Avenir', sans-serif;
  font-style: normal;
  font-weight: normal;

  font-size: 1rem;
  line-height: 1.5rem;
  color: #001a2f;
`;
export const PledgeAmountField = styled(TextFieldElement)`
  && {
    margin-bottom: 1rem;
  }
`;

export const PledgeCommentField = styled(TextFieldElement)`
  && {
    width: 80%;
  }
`;
export const ModalPledgeButton = styled(LoadingButton)`
  && {
    margin-top: 1.5rem;

    height: 3rem;
    border-radius: 8px;
    background: #00bacf;

    color: #001a2f;
    font-family: 'Avenir', sans-serif;
    font-size: 1rem;
    font-weight: 500;
    text-transform: inherit;

    &:hover {
      background-color: #00bacf;
      color: #001a2f;
    }
  }
`;
export const ModalMetaTitle = styled.h2`
  margin-top: -1.25rem;
  font-family: 'Avenir', sans-serif;
  font-style: normal;
  font-weight: bold;
  font-size: 1.8rem;
  line-height: 1.8rem;
  color: #00bacf;
`;
export const ModalMetaSubTitle = styled.h3`
  margin-top: 1.5rem;
  margin-bottom: 1.5rem;
  font-family: 'Avenir', sans-serif;
  font-style: normal;
  font-weight: 600;
  font-size: 1.1rem;
  line-height: 1.75rem;
  color: #001a2f;
`;
export const ModalMetaText = styled.p`
  font-family: 'Avenir', sans-serif;
  font-style: normal;
  font-weight: normal;
  font-size: 1rem;
  line-height: 1.5rem;
  color: #001a2f;
  white-space: pre-wrap;
  word-break: break-word;
`;

export const PledgeOptionsButtonGroup = muiStyled(ToggleButtonGroupElement)`
  margin: 0.75rem -0.5rem 1rem;
  flex-wrap: wrap;

  > .MuiToggleButton-root {
    margin-bottom: 0.5rem;
    margin-left: 0.5rem !important;
  }

  ~ .MuiFormHelperText-root {
    margin: -1rem 0rem 1rem;
  }
`;

export const PledgeOptionToggleButton = muiStyled(ToggleButton)`
  background: white;
  padding: 4px 12px 4px;
  border-radius: 8px !important;
  border: 1px solid #e2e2e2 !important;
  border-left: 1px solid #e2e2e2 !important;
  background-color: #fff;

  &.Mui-selected {
    border-color: #9db6ca !important;
  }
`;
