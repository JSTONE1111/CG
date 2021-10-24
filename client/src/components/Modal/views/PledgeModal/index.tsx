import React, { useContext, useState } from "react";
import { useParams } from "react-router";
import { APIContext } from "api";
import { pledge } from "api/commonGood";
import { ModalContext } from "components/Modal";
import { QuestionIcon } from "components/AppBar/images";
import { DonateIcon, CloseIcon } from "./images";
import * as SC from "./style";

const MAX_COMMENT_LENGTH = 50;

const PledgeModal = () => {
    const { open, handleClose } = useContext(ModalContext);
    const { useCommonGood } = useContext(APIContext);
    const { id } = useParams<{ id: string }>();
    const { metadata } = useCommonGood(id);

    const [amount, setAmount] = useState(0);
    const [comment, setComment] = useState('');
    const [errors, setErrors] = useState({ amount: '', comment: '' });

    const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setAmount(parseInt(event.target.value));
    };

    const handleCommentChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setComment(event.target.value);
    };

    const validate = () => {
        let temp = { ...errors }
        temp.amount = isNaN(amount) || (amount <= 0) ? "Must be more than 0" : "";
        // temp.comment = comment.length > MAX_COMMENT_LENGTH ? "Must be less than ${MAX_COMMENT_LENGTH} chars" : "";

        setErrors(temp);
        return Object.values(temp).every(x => x === "");
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        // TODO - success/error indications (missing design)
        if (validate()) {
            try {
                const pledger = "CHANGEME";
                await pledge(pledger, amount, comment);
                handleClose();
            } catch (error) {
                console.error(error);
            }
        }
    }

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
                        <form autoComplete="off" onSubmit={handleSubmit}>
                            <SC.PledgeAmountFrame>
                                <SC.AmountLabelWrapper>
                                    <SC.AmountLabel>Pledge amount (USDC tokens)</SC.AmountLabel>
                                    <QuestionIcon />
                                </SC.AmountLabelWrapper>
                                <SC.PledgeAmount
                                    label="Amount"
                                    variant="outlined"
                                    required
                                    inputProps={{ inputMode: 'numeric', pattern: '[0-9]*' }}
                                    error={errors.amount !== ""}
                                    helperText={errors.amount}
                                    onChange={handleAmountChange} />
                                <SC.PledgeComment
                                    label="Comment"
                                    variant="outlined"
                                    multiline rows={4}
                                    error={errors.comment !== ""}
                                    helperText={errors.comment}
                                    onChange={handleCommentChange} />
                            </SC.PledgeAmountFrame>
                            <SC.ModalPledgeButton variant="contained" type="submit">Pledge To This Project</SC.ModalPledgeButton>
                        </form>
                    </SC.ModalGutter>
                </SC.ModalLeftPanel>
                <SC.ModalSeparator />
                <SC.ModalRightPanel>
                    <SC.CloseButton onClick={handleClose}>
                        <CloseIcon />
                    </SC.CloseButton>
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