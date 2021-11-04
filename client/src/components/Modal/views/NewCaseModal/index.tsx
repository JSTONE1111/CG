import { ModalContext } from "components/Modal";
import CloseIcon from '@mui/icons-material/Close';
import GavelIcon from '@mui/icons-material/Gavel';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import { useContext } from "react";
import * as SC from "./style"

export const NewCaseModal = () => {
    const { open, handleClose } = useContext(ModalContext);

    return (
        <SC.NewCaseModal open={open} onClose={handleClose} >
            <SC.ModalContent>
                <SC.CloseButton disableRipple onClick={handleClose}>
                    <CloseIcon />
                </SC.CloseButton>
                <SC.ModalGutter>
                    <SC.ModalTitle>Add a new case</SC.ModalTitle>
                    <SC.ButtonRow>
                    <SC.IconButton disableRipple variant="outlined" iconColor="#7786ff" startIcon={<GavelIcon />}>
                        Verdict
                    </SC.IconButton>
                    <SC.IconButton disableRipple variant="outlined" iconColor="#e86a6a" startIcon={<CancelOutlinedIcon />}>
                        Abort
                    </SC.IconButton>
                    </SC.ButtonRow>

                </SC.ModalGutter>
            </SC.ModalContent>
        </SC.NewCaseModal>
    );

};