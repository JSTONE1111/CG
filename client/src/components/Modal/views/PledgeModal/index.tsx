import { useContext } from "react";
import { useParams } from "react-router";
import { APIContext } from "../../../../api";
import { ModalContext } from "../..";
import { QuestionIcon } from "../../../AppBar/images";
import { DonateIcon } from "./images";
import * as SC from "./style";

const PledgeModal = () => {
    const { open, handleClose } = useContext(ModalContext);
    const { useCommonGood } = useContext(APIContext);
    const { id } = useParams<{ id: string }>();
    const { metadata } = useCommonGood(id);

    return (
        <SC.PledgeModal open={open} onClose={handleClose} >
            <SC.ModalContent>
                <SC.ModalLeftPanel>
                    <SC.ModalGutter>
                        <SC.PledgeFrame>
                            <SC.PledgeHeader>
                                <DonateIcon />
                                <SC.PledgeKey>Pledge to this project</SC.PledgeKey>
                            </SC.PledgeHeader>
                        </SC.PledgeFrame>
                        <SC.PledgeAmountFrame>
                            <SC.AmountLabelWrapper>
                                <SC.AmountLabel>Pledge amount (USDC tokens)</SC.AmountLabel>
                                <QuestionIcon />
                            </SC.AmountLabelWrapper>
                            <SC.PledgeAmount label="Amount" variant="outlined" />
                            <SC.PledgeComment label="Comment" variant="outlined" multiline rows={4} />
                        </SC.PledgeAmountFrame>
                        <SC.ModalPledgeButton variant="contained">Pledge To This Project</SC.ModalPledgeButton>
                    </SC.ModalGutter>
                </SC.ModalLeftPanel>
                <SC.ModalSeparator />
                <SC.ModalRightPanel>
                    <SC.ModalGutter>
                        <SC.ModalMetaTitle>{metadata?.title}</SC.ModalMetaTitle>
                        <SC.ModalMetaSubTitle>General Description</SC.ModalMetaSubTitle>
                        <SC.ModalMetaText>{metadata?.description}</SC.ModalMetaText>
                        <SC.ModalMetaSubTitle>Objectives</SC.ModalMetaSubTitle>
                        <SC.ModalMetaText>{metadata?.objectives}</SC.ModalMetaText>
                    </SC.ModalGutter>
                </SC.ModalRightPanel>
            </SC.ModalContent>
        </SC.PledgeModal>
    );
};

export default PledgeModal;