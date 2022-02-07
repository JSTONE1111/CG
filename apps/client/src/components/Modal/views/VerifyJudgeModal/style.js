import styled from 'styled-components';
import {
  FormControl as _FormControl,
  Button,
  Modal,
  Checkbox,
  TextField as MuiTextField,
} from '@mui/material';
import { useField } from 'formik';

const FormikCheckbox = (props) => {
  const [field] = useField(props.name);

  return <Checkbox {...field} checked={field.value} />;
};

export const VerdictModal = styled(Modal)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: auto;
  width: fit-content;
  max-width: 592px;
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

export const FormControl = styled(_FormControl)``;

export const TermsCheckbox = styled(FormikCheckbox)`
  margin-top: -0.6rem !important;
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
  position: relative;
  font-family: 'Avenir', sans-serif;
`;

export const ModalTitle = styled.h2`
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

export const CheckboxLabel = styled.span`
  font-family: 'Avenir', sans-serif;
  font-size: 16px;
  line-height: 1.5;
  text-align: left;
  font-weight: normal;
  color: var(--common-dark-blue);

  & a {
    color: #7786ff;
    text-decoration: none;
    font-weight: 500;
  }
`;

export const ExecutorDetails = styled.div``;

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

export const Label = styled.label`
  font-weight: 500;
  font-size: 1rem;
  line-height: 1.5;
  color: var(--common-dark-blue);
  margin: 0.25rem 0px;
`;

export const TextField = styled(MuiTextField)`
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

export const RejectButton = styled(Button)`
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

export const ApproveButton = styled(RejectButton)`
  && {
    margin-right: 0.8rem;
    background: rgba(0, 186, 207, 0.12);

    & .MuiButton-startIcon {
      color: #00bacf;
    }
  }
`;

export const SubmitRow = styled.div`
  display: flex;
  justify-content: flex-end;
`;

export const Warning = styled.div``;
export const SubmitButton = styled(Button)`
  && {
    padding: 0.5rem 2.5rem;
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
