import { ModalContext } from "components/Modal";
import CloseIcon from '@mui/icons-material/Close';
import GavelIcon from '@mui/icons-material/Gavel';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import { useContext } from "react";
import { useParams } from "react-router";
import { toast } from "react-toastify";

import { JudgementContext } from "components/Tabs/JudgementBoard/JudgementContext";
import { CGCaseType, CGJudgement } from "api/types";

import * as SC from "./style"
import { Web3Context } from "../../../../web3";
import { CommonGoodContext } from "context/CommonGoodContext";


export const NewCaseModal = () => {
    const { open, handleClose } = useContext(ModalContext);
    const commonGood = useContext(CommonGoodContext);
    const { id } = useParams<{ id: string }>();
    const { newJudgement } = useContext(JudgementContext);
    const { context } = useContext(Web3Context);
	const initiator = context.account;


    const newCase = async (initiator: string, caseType: CGCaseType) => {
        const newCase: CGJudgement = {
            caseType: caseType,
            judgeAddress: initiator,
            contractAddress: id
        }

        try {
            await newJudgement(newCase);
            commonGood.refresh();
            handleClose();
        } catch (err) {
            console.error(err);
            toast.error(`Error creating new case`)
        }
    }

    return initiator ? (
        <SC.NewCaseModal open={open} onClose={handleClose} >
            <SC.ModalContent>
                <SC.CloseButton disableRipple onClick={handleClose}>
                    <CloseIcon />
                </SC.CloseButton>
                <SC.ModalGutter>
                    <SC.ModalTitle>Add a new case</SC.ModalTitle>
                    <SC.ButtonRow>
                        <SC.IconButton disableRipple variant="outlined" $iconColor="#7786ff" startIcon={<GavelIcon />}
                            onClick={() => newCase(initiator, CGCaseType.JUDGE_SUCCESS)}>
                            Verdict
                        </SC.IconButton>
                        <SC.IconButton disableRipple variant="outlined" $iconColor="#e86a6a" startIcon={<CancelOutlinedIcon />}
                            onClick={() => newCase(initiator, CGCaseType.ABORT)}>
                            Abort
                        </SC.IconButton>
                    </SC.ButtonRow>
                </SC.ModalGutter>
            </SC.ModalContent>
        </SC.NewCaseModal>
    ) : null;
};