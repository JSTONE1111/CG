import React, { useContext } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import { Link as RouterLink } from 'react-router-dom';

import FormControlLabel from '@mui/material/FormControlLabel';

import { Formik, FormikValues } from 'formik';

import { ModalContext } from '../../../Modal';
import { Web3Context } from '../../../../web3/context';

import * as SC from './style';

import { CommonGoodContext } from '../../../../context/CommonGoodContext';
import { toast } from 'react-toastify';
import { verifyJudge } from '../../../../api/commonGood';

import { commongoodJudgeSigner } from '@commongood/shared/signer';

interface VerdictModalProps {}

interface FormValues {
  email: string;
  personalLink: string;
  bio: string;
  agreedTerms: boolean;
}

const VerifyJudgeModal: React.VFC<VerdictModalProps> = () => {
  const { open, handleClose } = useContext(ModalContext);
  const { context: web3Context, signMessage } = useContext(Web3Context);
  const commonGood = useContext(CommonGoodContext);

  const validate = (values: FormikValues) => {
    if (!values.agreedTerms || !values.bio || !web3Context.account) {
      return false;
    }
    return true;
  };

  const formInitialValues: FormValues = {
    email: '',
    personalLink: '',
    bio: '',
    agreedTerms: false,
  };

  return (
    <SC.VerdictModal open={open} onClose={handleClose}>
      <SC.ModalContent>
        <SC.CloseButton disableRipple onClick={handleClose}>
          <CloseIcon />
        </SC.CloseButton>
        <SC.ModalGutter>
          <SC.ModalTitle>Verify as Judge</SC.ModalTitle>
          <Formik
            initialValues={formInitialValues}
            onSubmit={async (values, { setSubmitting, resetForm }) => {
              if (validate(values)) {
                setSubmitting(true);
                try {
                  const message = commongoodJudgeSigner.getMessage(
                    web3Context.account!,
                    commonGood.address
                  );
                  const result = await signMessage(message);
                  if (result.success) {
                    await verifyJudge(commonGood.address, {
                      judge: web3Context.account!,
                      email: values.email,
                      personalLink: values.personalLink,
                      bio: values.bio,
                      signature: result.data?.signature,
                      message: result.data?.message,
                    });
                    resetForm();
                    commonGood.refresh();
                    handleClose();
                  } else {
                    console.log(result);
                    toast.error(`Error signing message`);
                  }
                } catch (err) {
                  console.error(err);
                  toast.error(`Error during verification`);
                }
              }
            }}
          >
            {(formik) => {
              return (
                <SC.JudgementForm
                  autoComplete="off"
                  onSubmit={formik.handleSubmit}
                >
                  <SC.ExplanationText>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Bibendum tincidunt enim eget scelerisque sed. Nisl, aenean
                    eget consequat felis. Quam maecenas cursus congue non quis
                    dictum. Felis blandit nisl massa pharetra neque ullamcorper
                    non.
                  </SC.ExplanationText>
                  <SC.FormControl>
                    <SC.Label htmlFor="verifyForm-email">
                      Email Address
                    </SC.Label>
                    <SC.TextField
                      variant="outlined"
                      id="verifyForm-email"
                      name="email"
                      value={formik.values.email}
                      onChange={formik.handleChange}
                    />
                  </SC.FormControl>
                  <SC.FormControl>
                    <SC.Label htmlFor="verifyForm-personalLink">
                      Personal Link
                    </SC.Label>
                    <SC.TextField
                      variant="outlined"
                      id="verifyForm-personalLink"
                      name="personalLink"
                      value={formik.values.personalLink}
                      placeholder="twitter, linkedin, blog, etc..."
                      onChange={formik.handleChange}
                    />
                  </SC.FormControl>
                  <SC.FormControl>
                    <SC.Label htmlFor="verifyForm-bio">
                      Write something about yourself *
                    </SC.Label>
                    <SC.TextField
                      variant="outlined"
                      required
                      multiline
                      rows={4}
                      id="verifyForm-bio"
                      name="bio"
                      value={formik.values.bio}
                      onChange={formik.handleChange}
                    />
                  </SC.FormControl>
                  <SC.FormControl>
                    <FormControlLabel
                      control={
                        <SC.TermsCheckbox
                          name="agreedTerms"
                          checked={formik.values.agreedTerms}
                          onChange={formik.handleChange}
                        />
                      }
                      label={
                        <SC.CheckboxLabel>
                          I agree to the{' '}
                          <RouterLink to="/terms">
                            terms & conditions
                          </RouterLink>{' '}
                          and take upon myself the role of judge in this project
                        </SC.CheckboxLabel>
                      }
                    />
                  </SC.FormControl>
                  <SC.SubmitRow>
                    <SC.SubmitButton
                      type="submit"
                      disabled={formik.isSubmitting}
                      disableRipple
                      variant="contained"
                    >
                      Verify as Judge
                    </SC.SubmitButton>
                  </SC.SubmitRow>
                </SC.JudgementForm>
              );
            }}
          </Formik>
        </SC.ModalGutter>
      </SC.ModalContent>
    </SC.VerdictModal>
  );
};

export default VerifyJudgeModal;
