import React, { useContext } from 'react';
import { toast } from 'react-toastify';
import { ethers } from 'ethers';
import CloseIcon from '@mui/icons-material/Close';

import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';

import { useFormik } from 'formik';

import {
  ModalContext,
  encodeJudgmentTransaction,
  resolveError,
  Web3Context,
  CommonGoodContext,
} from '../../../../context';
import * as SC from './style';
import { CGCaseStatus, CGCaseType, CGJudgment } from '../../../../api/types';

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
  JudgmentContext,
  Verdict,
} from '../../../Tabs/JudgmentBoard/JudgmentContext';
import { SafeTransaction } from '@gnosis.pm/safe-core-sdk-types';
import assert from 'assert';

interface VerdictModalProps {
  judgment: CGJudgment;
}

interface FormValues {
  executor: string;
  explanation: string;
  verdict: Verdict;
}

export const VerdictModal: React.VFC<VerdictModalProps> = ({ judgment }) => {
  const { open, handleClose } = useContext(ModalContext);
  const { judgeSuccess, context: web3Context } = useContext(Web3Context);
  const ethersProvider = web3Context.library!;
  const commonGood = useContext(CommonGoodContext);
  const { updateJudgment } = useContext(JudgmentContext);
  const { safe, majority } = commonGood;

  const validate = (values: FormValues) => {
    if (!ethersProvider) return false;

    if (judgment.caseType === CGCaseType.JUDGE_SUCCESS) {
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
  // Note: this modifies the judgment with the approve/reject tx hash
  const passVerdict = async (
    judgment: CGJudgment,
    value: string,
    verdict: Verdict
  ) => {
    assert(safe);
    const data = encodeJudgmentTransaction(
      ethersProvider,
      commonGood.address,
      value
    );
    const accept = verdict === Verdict.ACCEPT;
    let txHash = accept ? judgment.approveTx : judgment.rejectTx;
    let transaction: SafeTransaction;
    if (!txHash) {
      // Create a new safe transaction to be signed by the judges.
      // TODO - potential race condition: two judges creating a transaction simultaneously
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
      // TODO - this is probably redundant. We must need the tx hash.
      const txData = await getTransaction(txHash);
      transaction = await createTransaction(safe, txData);
    }

    if (accept) {
      judgment.approveTx = txHash;
    } else {
      judgment.rejectTx = txHash;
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
      executor: judgment.caseType === CGCaseType.ABORT ? '0x0' : '',
      explanation: '',
      verdict: Verdict.ACCEPT,
    },
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      if (validate(values)) {
        setSubmitting(true);
        try {
          // TODO: The judgment logic herein (and related methods) should probably be refactored to a separate, testable component
          if (!safe) {
            // Single judge case. Create a judgment transaction directly with the CG contract
            const response = await judgeSuccess(
              commonGood.address,
              values.executor
            );
            if (!response.success) {
              throw new Error(response.error?.message);
            } else {
              if (values.verdict === Verdict.ACCEPT) {
                judgment.status = CGCaseStatus.ACCEPTED;
                judgment.approveTx = response.data.transactionHash;
              } else {
                judgment.status = CGCaseStatus.REJECTED;
                judgment.rejectTx = response.data.transactionHash;
              }
              await updateJudgment(judgment);
            }
          } else {
            // Multi judge voting is a composite process:
            // 1. Create (or retrieve) a Safe transaction (which is like a promise for a CG transaction)
            // 2. Sign the relevant (approve/reject) safe transaction
            // 3. Send the vote to the Gnosis transaction service
            // 4. (a) Check if a majority of votes has reach, and if so
            //    (b) Send the transaction that calls judgeSuccess on the CG contract (fulfill the promise)

            // 1. Create a judgment transaction using gnosis safe transaction service
            // a rejection transaction (for voting/signing "No")
            // Note: this mutates the judgment argument, specifically judgment.approveTx / judgment.rejectTx
            const txHash = await passVerdict(
              judgment,
              values.executor,
              values.verdict
            );
            // 2. Sign the transaction
            const signature = await signTransaction(safe, txHash);

            // 3. Send to Gnosis transaction service (for persistance)
            await confirmTransaction(txHash, signature.data);

            // 4. (a) Check if there's a majority (if not, judgment.status will remain OPEN)
            const approved = await checkAndExecute(judgment.approveTx);
            if (approved) {
              judgment.status = CGCaseStatus.ACCEPTED;
            } else {
              const rejected = await checkAndExecute(judgment.rejectTx);
              if (rejected) {
                judgment.status = CGCaseStatus.REJECTED;
              }
            }
            // 4. (b) If judgment is closed, execute the transaction that calls judgeSuccess on the CG contract
            if (judgment.status !== CGCaseStatus.OPEN) {
              const txData = await getTransaction(txHash);
              await executeTransaction(safe, txData);
            }
            // Update backend with judgment state
            await updateJudgment(judgment);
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

  /* cSpell:disable */
  const dummyText =
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore polore eu fugiat nulla pariatur.';
  /* cSpell:enable */

  return (
    <SC.VerdictModal open={open} onClose={handleClose}>
      <SC.ModalContent>
        <SC.CloseButton disableRipple onClick={handleClose}>
          <CloseIcon />
        </SC.CloseButton>
        <SC.ModalGutter>
          <SC.ModalTitle>{judgment.caseType}</SC.ModalTitle>
          <SC.JudgmentForm autoComplete="off" onSubmit={formik.handleSubmit}>
            <SC.ExplanationText>{dummyText}</SC.ExplanationText>
            {judgment.caseType === CGCaseType.JUDGE_SUCCESS && (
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
            <SC.JudgmentButtons>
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
            </SC.JudgmentButtons>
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
          </SC.JudgmentForm>
        </SC.ModalGutter>
      </SC.ModalContent>
    </SC.VerdictModal>
  );
};
