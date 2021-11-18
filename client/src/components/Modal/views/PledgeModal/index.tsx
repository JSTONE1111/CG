import React, { useContext, useState } from "react";
import { useParams } from "react-router";
import { toast } from "react-toastify";
import { CommonGoodContext } from "context/CommonGoodContext";
import { QuestionIcon } from "components/AppBar/images";
import { ModalContext } from "components/Modal";
import { Web3Context } from "../../../../web3";
import { CloseIcon, DonateIcon } from "./images";
import * as SC from "./style";

// const MAX_COMMENT_LENGTH = 50;

const PledgeModal = () => {
    const { open, handleClose } = useContext(ModalContext);
    const commonGood = useContext(CommonGoodContext);
    const { pledge } = useContext(Web3Context);
    const { id } = useParams<{ id: string }>();
    const { metadata } = commonGood.state;

    const [amount, setAmount] = useState(0.0);
    const [comment, setComment] = useState('');
    const [errors, setErrors] = useState({ amount: '', comment: '' });
    const [pledging, setPledging] = useState(false);

    const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setAmount(parseFloat(event.target.value));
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
        setPledging(true);
        if (validate()) {
            try {
                const response = await pledge(amount, comment, id);
                if (!response.success) {
                    toast.error(response?.error?.message, { position: 'top-center' })
                } else {
                    toast.success(`Pledge successful`)
                    commonGood.refresh();
                    handleClose();
                }
            } catch (error) {
                console.error(error);
            }
        }
        setPledging(false);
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
                                    // eslint-disable-next-line no-useless-escape
                                    inputProps={{ inputMode: 'numeric', pattern: '^(([0-9]*)|(([0-9]*)\.([0-9]*)))$' }}
                                    error={Boolean(errors.amount)}
                                    helperText={errors.amount}
                                    onChange={handleAmountChange} />
                                <SC.PledgeComment
                                    label="Comment"
                                    variant="outlined"
                                    multiline rows={4}
                                    error={Boolean(errors.comment)}
                                    helperText={errors.comment}
                                    onChange={handleCommentChange} />
                            </SC.PledgeAmountFrame>
                            <SC.ModalPledgeButton disabled={pledging} variant="contained" type="submit">Pledge To This Project</SC.ModalPledgeButton>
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