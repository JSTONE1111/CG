import { ModalContext } from "components/Modal";
import CloseIcon from '@mui/icons-material/Close';
import GavelIcon from '@mui/icons-material/Gavel';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import { useContext } from "react";
import { useParams } from "react-router";
import { toast } from "react-toastify";

import { CGCaseType, CGJudgement, JudgementContext } from "components/Tabs/JudgementBoard/JudgementContext";
import * as SC from "./style"
import { APIContext } from "api";

export const NewCaseModal = () => {
    const { open, handleClose } = useContext(ModalContext);

    const { id } = useParams<{ id: string }>();
    const { newJudgement } = useContext(JudgementContext);
    const { useCommonGood } = useContext(APIContext);
    const { judge } = useCommonGood(id);

    const newCase = async (caseType: CGCaseType) => {
        const newCase: CGJudgement = {
            caseType: caseType,
            judgeAddress: judge,
            contractAddress: id
        }

        try {
            await newJudgement(newCase);
            handleClose();
        } catch (err) {
            console.error(err);
            toast.error(`Error creating new case`)
        }
    }

    return (
        <SC.NewCaseModal open={open} onClose={handleClose} >
            <SC.ModalContent>
                <SC.CloseButton disableRipple onClick={handleClose}>
                    <CloseIcon />
                </SC.CloseButton>
                <SC.ModalGutter>
                    <SC.ModalTitle>Add a new case</SC.ModalTitle>
                    <SC.ButtonRow>
                        <SC.IconButton disableRipple variant="outlined" $iconColor="#7786ff" startIcon={<GavelIcon />}
                            onClick={() => newCase(CGCaseType.JUDGE_SUCCESS)}>
                            Verdict
                        </SC.IconButton>
                        <SC.IconButton disableRipple variant="outlined" $iconColor="#e86a6a" startIcon={<CancelOutlinedIcon />}
                            onClick={() => newCase(CGCaseType.ABORT)}>
                            Abort
                        </SC.IconButton>
                    </SC.ButtonRow>
                </SC.ModalGutter>
            </SC.ModalContent>
        </SC.NewCaseModal>
    );

};