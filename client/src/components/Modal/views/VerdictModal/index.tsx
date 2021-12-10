import { useContext } from "react";
import { useParams } from "react-router";
import { toast } from "react-toastify";
import { ethers } from "ethers";
import CloseIcon from '@mui/icons-material/Close';

import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';

import { useFormik } from 'formik';

import { ModalContext } from "components/Modal";
import { encodeJudgementTransaction, resolveError, Web3Context } from "web3/context";

import * as SC from "./style"
import { CGCaseStatus, CGCaseType, CGJudgement } from "api/types";

import { CommonGoodContext } from "context/CommonGoodContext";
import { signTransaction, confirmTransaction, createApprovalTransaction, createRejectionTransaction, createTransaction, executeTransaction, getOwnersApproved, getTransaction, getTransactionHash, proposeTransaction } from "api/Safe";
import { JudgementContext, Verdict } from "components/Tabs/JudgementBoard/JudgementContext";
import { SafeTransaction } from "@gnosis.pm/safe-core-sdk-types";
import assert from "assert";

interface VerdictModalProps {
    judgement: CGJudgement,
}

interface FormValues {
    executor: string
    explanation: string
    verdict: Verdict
}

export const VerdictModal: React.VFC<VerdictModalProps> = ({ judgement }) => {
    const { id } = useParams<{ id: string }>();
    const { open, handleClose } = useContext(ModalContext);
    const { judgeSuccess, context: web3Context } = useContext(Web3Context);
    const ethersProvider = web3Context.library!;
    const commonGood = useContext(CommonGoodContext);
    const { updateJudgement } = useContext(JudgementContext);
    const { safe, majority } = commonGood.state;
    
    const validate = (values: any) => {
        if (!ethersProvider) return false;

        if (judgement.caseType === CGCaseType.JUDGE_SUCCESS) {
            if (values.executor === "0x0") {
                // TODO: error message, better comparison (hex value)
                return false;
            }
        } else {
            values.executor = ethers.constants.AddressZero;
        }

        return true;
    }

    const passVerdict = async (judgement: CGJudgement, value: string, verdict: Verdict) => {
        assert(safe);
        const data = encodeJudgementTransaction(ethersProvider, id, value);
        const accept = (verdict ===  Verdict.ACCEPT);
        let txHash =  accept ? judgement.approveTx : judgement.rejectTx;
        let transaction: SafeTransaction;
        if (!txHash) {
            // TODO - race condition: two judges creating a transaction simultanaeously
            let createTransactionFn = accept ? createApprovalTransaction : createRejectionTransaction;
            transaction = await createTransactionFn(safe, id, data);
            txHash = await getTransactionHash(safe, transaction);
            await proposeTransaction(safe.getAddress(), transaction, txHash, web3Context.account!);
        } else {
            const txData =  await getTransaction(txHash);
            transaction = await createTransaction(safe, txData);
        }

        if (accept) {
            judgement.approveTx = txHash;
        } else {
            judgement.rejectTx = txHash;
        }

        return txHash;
    }

    const checkAndExecute = async (txHash: string | undefined): Promise<boolean> => {
        if (!txHash) return false;

        const signatures = await getOwnersApproved(safe!, txHash!);
        console.log(`signers: ${signatures}`);
        return (majority > 0) && signatures.length >= majority;
    }

    const formik = useFormik<FormValues>({
        initialValues: {
            executor: judgement.caseType === CGCaseType.ABORT ? "0x0" : "",
            explanation: "",
            verdict: Verdict.ACCEPT

        },
        onSubmit: async (values, {setSubmitting, resetForm}) => {
            if (validate(values)) {
                setSubmitting(true);
                try {
                    if (!safe) {
                        const response = await judgeSuccess(id, values.executor);
                        if (!response.success) {
                            throw new Error(response.error?.message);
                        } else {
                            if (values.verdict ===  Verdict.ACCEPT) {
                                judgement.status = CGCaseStatus.ACCEPTED;
                                judgement.approveTx = response.data.transactionHash; 
                            } else {
                                judgement.status = CGCaseStatus.REJECTED;
                                judgement.rejectTx = response.data.transactionHash; 
                            }
                            await updateJudgement(judgement);
                        }
                    }
                    else {
                        // Create a judgement transaction
                        const txHash = await passVerdict(judgement, values.executor, values.verdict);
                        const signature = await signTransaction(safe, txHash);
                        await confirmTransaction(txHash, signature.data)
                        
                        // Check if enough signatures 
                        const approved = await checkAndExecute(judgement.approveTx);
                        if (approved) {
                            judgement.status = CGCaseStatus.ACCEPTED;
                        } else {
                            const rejected = await checkAndExecute(judgement.rejectTx);
                            if (rejected) {
                                judgement.status = CGCaseStatus.REJECTED;
                            }
                        }
                        if (judgement.status !== CGCaseStatus.OPEN) {
                            // Settle it
                            const txData =  await getTransaction(txHash);
                            await executeTransaction(safe, txData);
                        }
                        // Update backend
                        await updateJudgement(judgement);
                    }
                    toast.success(`Verdict successful`);
                } catch (error) {
                    console.error(error);
                    const message = resolveError(error);
                    toast.error(message, { position: 'top-center' })
                }
                resetForm();
                commonGood.refresh();
                handleClose();
            }
        },
    });

    return (
        <SC.VerdictModal open={open} onClose={handleClose} >
            <SC.ModalContent>
                <SC.CloseButton disableRipple onClick={handleClose}>
                    <CloseIcon />
                </SC.CloseButton>
                <SC.ModalGutter>
                    <SC.ModalTitle>{judgement.caseType}</SC.ModalTitle>
                    <SC.JudgementForm autoComplete="off" onSubmit={formik.handleSubmit}>
                        <SC.ExplanationText>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore polore eu fugiat nulla pariatur.</SC.ExplanationText>
                        {judgement.caseType === CGCaseType.JUDGE_SUCCESS && <SC.ExecutorDetails>
                            <SC.Label>Executor address</SC.Label>
                            <SC.TextField
                                variant="outlined"
                                required
                                inputProps={{ pattern: '^0[xX][0-9a-fA-F]+$' }}
                                id="executor"
                                name="executor"
                                value={formik.values.executor}
                                onChange={formik.handleChange} />
                        </SC.ExecutorDetails>}
                        <SC.JudgementButtons>
                            <FormControl component="fieldset">
                                <RadioGroup
                                    row
                                    aria-label="verdict"
                                    value={formik.values.verdict}
                                    name="verdict"
                                    onChange={formik.handleChange}>
                                    <FormControlLabel value={Verdict.ACCEPT} control={<Radio />} label="Accept" />
                                    <FormControlLabel value={Verdict.REJECT} control={<Radio />} label="Reject" />
                                </RadioGroup>
                            </FormControl>
                        </SC.JudgementButtons>
                        <SC.Justification>
                            <SC.Label>Please explain your decision</SC.Label>
                            <SC.TextField
                                variant="outlined"
                                required
                                multiline rows={4}
                                id="explanation"
                                name="explanation"
                                value={formik.values.explanation}
                                onChange={formik.handleChange} />
                        </SC.Justification>
                        <SC.SubmitRow>
                            <SC.Warning><b>Please note:</b> Your decision is final, you will not be able to change it.</SC.Warning>
                            <SC.SubmitButton type="submit" disabled={formik.isSubmitting} disableRipple variant="contained">
                                Submit Verdict
                            </SC.SubmitButton>
                        </SC.SubmitRow>
                    </SC.JudgementForm>
                </SC.ModalGutter>
            </SC.ModalContent>
        </SC.VerdictModal>
    );

};