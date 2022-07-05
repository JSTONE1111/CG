import React, { useContext } from 'react';
import { ethers } from 'ethers';
// import { toast } from 'react-toastify';

import CloseIcon from '@mui/icons-material/Close';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';

import { Formik, FormikHelpers } from 'formik';

import { ModalContext } from '../../../../contexts/ModalContext';
import { useCommonGoodStore } from '@commongood/interface/components';

import * as SC from './style';
import { Box } from '@mui/material';
import { Hammer } from './hammer';

interface VerdictFormValues {
  executor: string;
  verdict: 'accept' | 'reject';
  explanation: string;
}

export const VerdictModal: React.VFC = () => {
  const { open, handleClose } = useContext(ModalContext);
  const { verdictStore } = useCommonGoodStore();
  function onSubmit(values: VerdictFormValues) {
    const winner =
      values.verdict === 'accept'
        ? values.executor
        : ethers.constants.AddressZero;

    // Winner is zero address if the verdict is reject
    verdictStore.passVerdict(winner, values.explanation);
  }
  return (
    <SC.VerdictModal open={open} onClose={handleClose}>
      <SC.ModalContent>
        <SC.CloseButton disableRipple onClick={handleClose}>
          <CloseIcon />
        </SC.CloseButton>
        <SC.ModalGutter>
          <Formik<VerdictFormValues>
            onSubmit={onSubmit}
            initialValues={{ verdict: 'accept', explanation: '', executor: '' }}
          >
            {({ values, handleChange, handleSubmit, isSubmitting }) => {
              return (
                <>
                  <Box display="flex">
                    <Hammer />
                    <SC.ModalTitle>Verdict</SC.ModalTitle>
                  </Box>
                  <SC.JudgementForm autoComplete="off" onSubmit={handleSubmit}>
                    <SC.JudgementButtons>
                      <FormControl component="fieldset">
                        <SC.Label as="div">Your Verdict</SC.Label>
                        <RadioGroup
                          row
                          aria-label="verdict"
                          value={values.verdict}
                          name="verdict"
                          onChange={handleChange}
                        >
                          <FormControlLabel
                            value="accept"
                            control={<Radio />}
                            label="Approve"
                          />
                          <FormControlLabel
                            value="reject"
                            control={<Radio />}
                            label="Reject"
                          />
                        </RadioGroup>
                      </FormControl>
                    </SC.JudgementButtons>
                    <FormControl
                      component="fieldset"
                      disabled={values.verdict === 'reject'}
                    >
                      <SC.Label htmlFor="executor">Executor address</SC.Label>
                      <SC.TextField
                        variant="outlined"
                        required
                        inputProps={{ pattern: '^0[xX][0-9a-fA-F]+$' }}
                        id="executor"
                        name="executor"
                        placeholder={ethers.constants.AddressZero}
                        value={
                          values.verdict !== 'reject' ? values.executor : ''
                        }
                        onChange={handleChange}
                        disabled={values.verdict === 'reject'}
                      />
                    </FormControl>
                    <FormControl>
                      <SC.Label htmlFor="explanation">
                        Please explain your decision
                      </SC.Label>
                      <SC.TextField
                        variant="outlined"
                        required
                        multiline
                        rows={4}
                        id="explanation"
                        name="explanation"
                        value={values.explanation}
                        onChange={handleChange}
                      />
                    </FormControl>
                    <SC.SubmitRow>
                      <SC.Warning>
                        <b>Please note:</b> Your decision is final, you will not
                        be able to change it.
                      </SC.Warning>
                      <SC.SubmitButton
                        type="submit"
                        disabled={
                          verdictStore.task.isLoading ||
                          verdictStore.task.isRefetching
                        }
                        disableRipple
                        variant="contained"
                      >
                        Submit Verdict
                      </SC.SubmitButton>
                    </SC.SubmitRow>
                  </SC.JudgementForm>
                </>
              );
            }}
          </Formik>
        </SC.ModalGutter>
      </SC.ModalContent>
    </SC.VerdictModal>
  );
};
