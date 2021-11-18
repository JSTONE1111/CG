import moment from "moment";
import React from "react";
import { useContext, useEffect } from "react";
import { useParams } from "react-router";
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { ethers } from "ethers";
import { EthersAdapter } from '@gnosis.pm/safe-core-sdk';

import { CommonGoodContext } from "context/CommonGoodContext";
import { ModalContext, ModalContextProvider } from "components/Modal";
import { CGCaseStatus, CGJudgement, JudgementContext } from "./JudgementContext";
import { NewCaseModal } from "components/Modal/views/NewCaseModal";
import { VerdictModal } from "components/Modal/views/VerdictModal";

import { useSafeContext } from '../../../context/SafeContext';
import { connectExistingSafe } from '../../../api/Safe';
import { ContractDetails } from "./SafeDetails";

import { JudgeInfo } from "./JudgeInfo";

import * as SC from "./style";
import { Web3Context } from "../../../web3";


export const JudgementBoardPanel = () => {
    const commonGood  = useContext(CommonGoodContext);
    const { judge } = commonGood.state;

    const { context } = useContext(Web3Context)
    let safeContext = useSafeContext();
    const updateSafe = safeContext.updateSafe;
    
    useEffect(() => {
        const ethersProvider = context.library;
        if (ethersProvider) {
            const signer = ethersProvider.getSigner();
            const ethersAdapter = new EthersAdapter({ ethers, signer });
    
            connectExistingSafe(ethersAdapter, judge)
                .then(newSafe => updateSafe(newSafe))
                .catch(err => {
                    // Use single judge
                    console.log(err);
                })
        }
    });

    return (
        <SC.JudgementBoardPanelWrapper>
            <ModalContextProvider>
                <CasesList title="Open Cases" statusFilters={[CGCaseStatus.OPEN]} />
            </ModalContextProvider>

            <ModalContextProvider>
                <NewCaseSection />
            </ModalContextProvider>

            <CasesList title="Closed Cases" statusFilters={[CGCaseStatus.ACCEPTED, CGCaseStatus.REJECTED]} />

            <SC.JBSection>
                <SC.JBSectionTitle>Project Judges</SC.JBSectionTitle>
                <SC.JBSectionContent>
                    {safeContext.state.safe ? <ContractDetails /> : <JudgeInfo address={judge} />}
                </SC.JBSectionContent>
            </SC.JBSection>
            <SC.JBSeparator />
            <SC.JBSection>
                <SC.JBSectionTitle>How Judgement Works</SC.JBSectionTitle>
                <SC.JBSectionContent>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra sit elementum vulputate quam nec urna. Semper egestas pellentesque enim sit eros, risus viverra lorem integer. Sit ipsum, at aenean massa arcu auctor consequat porttitor integer. Habitasse purus morbi cras sapien ullamcorper dolor et, ornare ipsum.
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra sit elementum vulputate quam nec urna. Semper egestas pellentesque enim sit eros, risus viverra lorem integer. Sit ipsum, at aenean massa arcu auctor consequat porttitor integer. Habitasse purus morbi cras sapien ullamcorper dolor et, ornare ipsum.
                </SC.JBSectionContent>
            </SC.JBSection>
        </SC.JudgementBoardPanelWrapper>
    )
}

// TODO - duplicate
const formatAddress = (address: string) => {
    if (address)
        return address.substr(0, 6) + '...' + address.substr(address.length - 4, address.length);
    return "";
}


const NewCaseSection = () => {
    const { handleOpen } = useContext(ModalContext);

    return (
        <SC.NewCaseSection>
            <SC.JBSectionTitle></SC.JBSectionTitle>
            <SC.JBSectionContent>
                <SC.NewCaseButton disableRipple onClick={handleOpen} variant="text" startIcon={<AddCircleOutlineIcon />}>
                    Add a new case
                </SC.NewCaseButton>
            </SC.JBSectionContent>
            <NewCaseModal />
        </SC.NewCaseSection>
    )
}

const CasesList: React.FC<{ statusFilters: CGCaseStatus[], title: string }> = ({ statusFilters, title }) => {
    const { id } = useParams<{ id: string }>();
    const { useJudgements } = useContext(JudgementContext);
    const judgements: CGJudgement[] = useJudgements(id);
    const filteredCases = judgements ? judgements.filter(j => (j.status) && statusFilters.indexOf(j.status) >= 0) : [];


    const { handleOpen } = useContext(ModalContext);
    const openVerdictModal = (judgementId?: string) => {
        console.log(`opening verdict for ${judgementId}`);
        handleOpen();
    }

    return (
        <React.Fragment>
            {(filteredCases.length > 0) ? filteredCases.map((j, i) => (
                <SC.NewCaseSection key={j.id}>
                    <SC.JBSectionTitle>{(i === 0) ? title : null}</SC.JBSectionTitle>
                    <SC.JBSectionContent>
                        <SC.CaseWrapper>
                            <SC.CaseDate>{moment(j.createdAt).format('DD/MM/YYYY')}</SC.CaseDate>
                            <SC.CaseType>{j.caseType}</SC.CaseType>
                            <SC.CaseInitiator>{formatAddress(j.judgeAddress)}</SC.CaseInitiator>
                            <SC.CaseStatus>{j.status}</SC.CaseStatus>
                            {(j.status === CGCaseStatus.OPEN) ?
                                <SC.VerdictButton disableRipple onClick={() => openVerdictModal(j.id)} variant="outlined">Verdict</SC.VerdictButton> :
                                null}
                        </SC.CaseWrapper>
                    </SC.JBSectionContent>
                </SC.NewCaseSection>
            )) : (
                <SC.NewCaseSection>
                    <SC.JBSectionTitle>{title}</SC.JBSectionTitle>
                    <SC.JBEmptySection>
                        No {title} at the moment
                    </SC.JBEmptySection>
                </SC.NewCaseSection>
            )}
            <VerdictModal />
        </React.Fragment>
    )
}


