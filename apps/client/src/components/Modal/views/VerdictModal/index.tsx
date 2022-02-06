import React, { useContext } from 'react';
import { toast } from 'react-toastify';
import { ethers } from 'ethers';
import CloseIcon from '@mui/icons-material/Close';

import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';

import { useFormik } from 'formik';

import { ModalContext } from '../../../Modal';
import {
  encodeJudgementTransaction,
  resolveError,
  Web3Context,
} from '../../../../web3/context';

import * as SC from './style';
import { CGCaseStatus, CGCaseType, CGJudgement } from '../../../../api/types';

import { CommonGoodContext } from '../../../../context/CommonGoodContext';
import {
  signTransaction,
  confirmTransaction,
  createApprovalTransaction,
  createRejectionTransaction,
  createTransaction,
  executeTransaction,
  getOwnersApproved,
  getTransaction,
  getTransactionHash,
  proposeTransaction,
} from '../../../../api/Safe';
import {
  JudgementContext,
  Verdict,
} from '../../../Tabs/JudgementBoard/JudgementContext';
import { SafeTransaction } from '@gnosis.pm/safe-core-sdk-types';
import assert from 'assert';

interface VerdictModalProps {
  judgement: CGJudgement;
}

interface FormValues {
  executor: string;
  explanation: string;
  verdict: Verdict;
}

export const VerdictModal: React.VFC<VerdictModalProps> = ({ judgement }) => {
  const { open, handleClose } = useContext(ModalContext);
  const { judgeSuccess, context: web3Context } = useContext(Web3Context);
  const ethersProvider = web3Context.library!;
  const commonGood = useContext(CommonGoodContext);
  const { updateJudgement } = useContext(JudgementContext);
  const { safe, majority } = commonGood;

  const validate = (values: FormValues) => {
    if (!ethersProvider) return false;

    if (judgement.caseType === CGCaseType.JUDGE_SUCCESS) {
      if (values.executor === '0x0') {
        // TODO: error message, better comparison (hex value)
        return false;
      }
    } else {
      values.executor = ethers.constants.AddressZero;
    }

    return true;
  };

  // Creates a new safe transaction or returns the txHash for an existing one
  // Note: this modifies the judgement with the approve/reject tx hash
  const passVerdict = async (
    judgement: CGJudgement,
    value: string,
    verdict: Verdict
  ) => {
    assert(safe);
    const data = encodeJudgementTransaction(
      ethersProvider,
      commonGood.address,
      value
    );
    const accept = verdict === Verdict.ACCEPT;
    let txHash = accept ? judgement.approveTx : judgement.rejectTx;
    let transaction: SafeTransaction;
    if (!txHash) {
      // Create a new safe transaction to be signed by the judges.
      // TODO - potential race condition: two judges creating a transaction simultanaeously
      const createTransactionFn = accept
        ? createApprovalTransaction
        : createRejectionTransaction;
      transaction = await createTransactionFn(safe, commonGood.address, data);
      txHash = await getTransactionHash(safe, transaction);
      await proposeTransaction(
        safe.getAddress(),
        transaction,
        txHash,
        web3Context.account!
      );
    } else {
      // TODO - this is probably redundant. We hust need the tx hash.
      const txData = await getTransaction(txHash);
      transaction = await createTransaction(safe, txData);
    }

    if (accept) {
      judgement.approveTx = txHash;
    } else {
      judgement.rejectTx = txHash;
    }

    return txHash;
  };

  const checkAndExecute = async (
    txHash: string | undefined
  ): Promise<boolean> => {
    if (!txHash) return false;

    const signatures = await getOwnersApproved(safe!, txHash!);
    console.log(`signers: ${signatures}`);
    return majority > 0 && signatures.length >= majority;
  };

  const formik = useFormik<FormValues>({
    initialValues: {
      executor: judgement.caseType === CGCaseType.ABORT ? '0x0' : '',
      explanation: '',
      verdict: Verdict.ACCEPT,
    },
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      if (validate(values)) {
        setSubmitting(true);
        try {
          // TODO: The judgemen logic herein (and related methods) should probably be refactored to a separate, testable component
          if (!safe) {
            // Single judge case. Create a judgement transaction directly with the CG contract
            const response = await judgeSuccess(
              commonGood.address,
              values.executor
            );
            if (!response.success) {
              throw new Error(response.error?.message);
            } else {
              if (values.verdict === Verdict.ACCEPT) {
                judgement.status = CGCaseStatus.ACCEPTED;
                judgement.approveTx = response.data.transactionHash;
              } else {
                judgement.status = CGCaseStatus.REJECTED;
                judgement.rejectTx = response.data.transactionHash;
              }
              await updateJudgement(judgement);
            }
          } else {
            // Multi judge voting is a composite process:
            // 1. Create (or retrieve) a Safe transaction (which is like a promise for a CG transaction)
            // 2. Sign the relevant (approve/reject) safe transaction
            // 3. Send the vote to the Gnosis transaction service
            // 4. (a) Check if a majority of votes has reach, and if so
            //    (b) Send the transaction that calls judgeSuccess on the CG contract (fulfill the promise)

            // 1. Create a judgement transaction using gnosis safe transaction service
            // a rejection transaction (for voting/signing "No")
            // Note: this mutates the judgement argument, specifically judgement.approveTx / judgement.rejectTx
            const txHash = await passVerdict(
              judgement,
              values.executor,
              values.verdict
            );
            // 2. Sign the transaction
            const signature = await signTransaction(safe, txHash);

            // 3. Send to Gnosis transaction service (for persistance)
            await confirmTransaction(txHash, signature.data);

            // 4. (a) Check if there's a majority (if not, judgement.status will remain OPEN)
            const approved = await checkAndExecute(judgement.approveTx);
            if (approved) {
              judgement.status = CGCaseStatus.ACCEPTED;
            } else {
              const rejected = await checkAndExecute(judgement.rejectTx);
              if (rejected) {
                judgement.status = CGCaseStatus.REJECTED;
              }
            }
            // 4. (b) If judgement is closed, execute the transaction that calls judgeSuccess on the CG contract
            if (judgement.status !== CGCaseStatus.OPEN) {
              const txData = await getTransaction(txHash);
              await executeTransaction(safe, txData);
            }
            // Update backend with judgement state
            await updateJudgement(judgement);
          }
          toast.success(`Verdict successful`);
        } catch (error) {
          console.error(error);
          const message = resolveError(error);
          toast.error(message, { position: 'top-center' });
        }
        resetForm();
        commonGood.refresh();
        handleClose();
      }
    },
  });

  return (
    <SC.VerdictModal open={open} onClose={handleClose}>
      <SC.ModalContent>
        <SC.CloseButton disableRipple onClick={handleClose}>
          <CloseIcon />
        </SC.CloseButton>
        <SC.ModalGutter>
          <SC.ModalTitle>{judgement.caseType}</SC.ModalTitle>
          <SC.JudgementForm autoComplete="off" onSubmit={formik.handleSubmit}>
            <SC.ExplanationText>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore polore eu fugiat nulla
              pariatur.
            </SC.ExplanationText>
            {judgement.caseType === CGCaseType.JUDGE_SUCCESS && (
              <SC.ExecutorDetails>
                <SC.Label>Executor address</SC.Label>
                <SC.TextField
                  variant="outlined"
                  required
                  inputProps={{ pattern: '^0[xX][0-9a-fA-F]+$' }}
                  id="executor"
                  name="executor"
                  value={formik.values.executor}
                  onChange={formik.handleChange}
                />
              </SC.ExecutorDetails>
            )}
            <SC.JudgementButtons>
              <FormControl component="fieldset">
                <RadioGroup
                  row
                  aria-label="verdict"
                  value={formik.values.verdict}
                  name="verdict"
                  onChange={formik.handleChange}
                >
                  <FormControlLabel
                    value={Verdict.ACCEPT}
                    control={<Radio />}
                    label="Accept"
                  />
                  <FormControlLabel
                    value={Verdict.REJECT}
                    control={<Radio />}
                    label="Reject"
                  />
                </RadioGroup>
              </FormControl>
            </SC.JudgementButtons>
            <SC.Justification>
              <SC.Label>Please explain your decision</SC.Label>
              <SC.TextField
                variant="outlined"
                required
                multiline
                rows={4}
                id="explanation"
                name="explanation"
                value={formik.values.explanation}
                onChange={formik.handleChange}
              />
            </SC.Justification>
            <SC.SubmitRow>
              <SC.Warning>
                <b>Please note:</b> Your decision is final, you will not be able
                to change it.
              </SC.Warning>
              <SC.SubmitButton
                type="submit"
                disabled={formik.isSubmitting}
                disableRipple
                variant="contained"
              >
                Submit Verdict
              </SC.SubmitButton>
            </SC.SubmitRow>
          </SC.JudgementForm>
        </SC.ModalGutter>
      </SC.ModalContent>
    </SC.VerdictModal>
  );
};
