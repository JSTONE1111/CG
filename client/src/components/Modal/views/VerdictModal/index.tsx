import { ModalContext } from "components/Modal";
import CloseIcon from '@mui/icons-material/Close';
import CircleOutlinedIcon from '@mui/icons-material/CircleOutlined';
import CircleIcon from '@mui/icons-material/Circle';
import { useContext, useState } from "react";
import * as SC from "./style"

export const VerdictModal = () => {
    const { open, handleClose } = useContext(ModalContext);
    const [executor, setExecutor] = useState('');
    const [explanation, setExplanation] = useState('');


    const handleExecutorChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setExecutor(event.target.value);
    };

    const handleExplanationChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setExplanation(event.target.value);
    };

    const approve = () => { 
        console.log(`APPROVE!`)
        console.log(`executor: ${executor}`)
        console.log(`explanation: ${explanation}`)
    }
    const reject = () => {
        console.log(`REJECT!`)
        console.log(`executor: ${executor}`)
        console.log(`explanation: ${explanation}`)
     }


    return (
        <SC.VerdictModal open={open} onClose={handleClose} >
            <SC.ModalContent>
                <SC.CloseButton disableRipple onClick={handleClose}>
                    <CloseIcon />
                </SC.CloseButton>
                <SC.ModalGutter>
                    <SC.ModalTitle>Verdict</SC.ModalTitle>
                    <SC.JudgementForm>
                        <SC.ExplanationText>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore polore eu fugiat nulla pariatur.</SC.ExplanationText>
                        <SC.ExecutorDetails>
                            <SC.Label>Executor address</SC.Label>
                            <SC.TextField
                                variant="outlined"
                                required
                                inputProps={{ pattern: '^0[xX][0-9a-fA-F]+$' }}
                                onChange={handleExecutorChange} />
                        </SC.ExecutorDetails>
                        <SC.JudgementButtons>
                            <SC.ApproveButton disableRipple onClick={approve} variant="outlined" startIcon={<CircleIcon />}>
                                Approve
                            </SC.ApproveButton>
                            <SC.RejectButton disableRipple onClick={reject} variant="outlined" startIcon={<CircleOutlinedIcon />}>
                                Reject
                            </SC.RejectButton>
                        </SC.JudgementButtons>
                        <SC.Justification>
                            <SC.Label>Please explain your decision</SC.Label>
                            <SC.TextField
                                variant="outlined"
                                required
                                multiline rows={4}
                                onChange={handleExplanationChange} />
                        </SC.Justification>
                        <SC.SubmitRow>
                            <SC.Warning><b>Please note:</b> Your decision is final, you will not be able to change it.</SC.Warning>
                            <SC.SubmitButton disableRipple variant="contained">
                                Submit Verdict
                            </SC.SubmitButton>

                        </SC.SubmitRow>
                    </SC.JudgementForm>
                </SC.ModalGutter>
            </SC.ModalContent>
        </SC.VerdictModal>
    );

};