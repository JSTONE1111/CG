import { Tooltip } from "@mui/material";
import moment from "moment";
import React from "react";
import { useContext, useState } from "react";
import { useParams } from "react-router";
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { APIContext } from "api";
import { ModalContext, ModalContextProvider } from "components/Modal";
import { CGCaseStatus, CGJudgement, JudgementContext } from "./JudgementContext";
import { NewCaseModal } from "components/Modal/views/NewCaseModal";
import { ExpandIcon } from "./images";
import * as SC from "./style";

export const JudgementBoardPanel = () => {
    return (
        <SC.JudgementBoardPanelWrapper>

            <CasesList title="Open Cases" statusFilters={[CGCaseStatus.OPEN]} />

            <ModalContextProvider>
                <NewCaseSection />
            </ModalContextProvider>

            <CasesList title="Closed Cases" statusFilters={[CGCaseStatus.ACCEPTED, CGCaseStatus.REJECTED]} />

            <SC.JBSection>
                <SC.JBSectionTitle>Project Judges</SC.JBSectionTitle>
                <SC.JBSectionContent>
                    <JudgeInfo />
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

const CasesList: React.FC<{ statusFilters: CGCaseStatus[] , title: string }> = ({ statusFilters, title }) => {
    const { id } = useParams<{ id: string }>();
    const { useJudgements } = useContext(JudgementContext);
    const judgements: CGJudgement[] = useJudgements(id);

    const getList = () => {
        const res = judgements.filter(j => (j.status) && statusFilters.indexOf(j.status) >= 0);
        return res;
    }

    return (
        <React.Fragment>
            {judgements ? getList().map((j, i) => (
                <SC.NewCaseSection key={j.id}>
                    <SC.JBSectionTitle>{(i === 0) ? title : null}</SC.JBSectionTitle>
                    <SC.JBSectionContent>
                        <SC.CaseWrapper>
                            <SC.CaseDate>{moment(j.createdAt).format('DD/MM/YYYY')}</SC.CaseDate>
                            <SC.CaseType>{j.caseType}</SC.CaseType>
                            <SC.CaseInitiator>{formatAddress(j.judgeAddress)}</SC.CaseInitiator>
                            <SC.CaseStatus>{j.status}</SC.CaseStatus>
                        </SC.CaseWrapper>
                    </SC.JBSectionContent>
                </SC.NewCaseSection>
            )) : null}
        </React.Fragment>
    )

    // return (
    //     <SC.CasesList>
    //         {judgements ? getList().map(j => (
    //             <SC.JBSectionContent key={j.id}>
    //                 <SC.CaseDate>{moment(j.createdAt).format('DD/MM/YYYY')}</SC.CaseDate>
    //                 <SC.CaseType>{j.caseType}</SC.CaseType>
    //                 <SC.CaseInitiator>{formatAddress(j.judgeAddress)}</SC.CaseInitiator>
    //                 <SC.CaseStatus>{j.status}</SC.CaseStatus>
    //             </SC.JBSectionContent>
    //         )) : null}

    //     </SC.CasesList>
    // )
}


const JudgeInfo = () => {
    const { id } = useParams<{ id: string }>();
    const { useCommonGood } = useContext(APIContext);
    const { judge } = useCommonGood(id);

    const [expanded, setExpanded] = useState(false);

    const handleExpandClick = () => {
        setExpanded(!expanded);
    };

    return (judge) ? (
        <SC.JudgeInfoWrapper>
            <SC.ExpandButton $expand={expanded} onClick={handleExpandClick} size="small" disableRipple={true} disableFocusRipple={true} >
                <ExpandIcon />
            </SC.ExpandButton>
            <SC.JudgeData>
                <Tooltip title={judge} placement="top-start">
                    <SC.JudgeAddress>
                        {formatAddress(judge)}
                    </SC.JudgeAddress>
                </Tooltip>
                <SC.ExpandDetails in={expanded} unmountOnExit>
                    <SC.AboutLabel>About the judge:</SC.AboutLabel>
                    <SC.AboutText>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra sit elementum vulputate quam nec urna. Semper egestas pellentesque enim sit eros, risus viverra lorem integer. Sit ipsum, at aenean massa arcu auctor consequat porttitor integer. Habitasse purus morbi cras sapien ullamcorper dolor et, ornare ipsum.
                    </SC.AboutText>
                </SC.ExpandDetails>
            </SC.JudgeData>
            <SC.VerifiedStatus>
                Verified
            </SC.VerifiedStatus>
        </SC.JudgeInfoWrapper>

    ) : null;
}
