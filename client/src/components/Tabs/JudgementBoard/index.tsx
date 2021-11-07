import { Tooltip } from "@mui/material";
import { useContext, useState } from "react";
import { useParams } from "react-router";
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { APIContext } from "api";
import { ModalContext, ModalContextProvider } from "components/Modal";
import { JudgementContext, JudgementProvider } from "./JudgementContext";
import { NewCaseModal } from "components/Modal/views/NewCaseModal";
import { ExpandIcon } from "./images";
import * as SC from "./style";

export const JudgementBoardPanel = () => {
    const { id } = useParams<{ id: string }>();
    const { useJudgements } = useContext(JudgementContext);
    const judgements = useJudgements(id);

    return (
        <SC.JudgementBoardPanelWrapper>
            <SC.JBSection>
                <SC.JBSectionTitle>Open Cases</SC.JBSectionTitle>
                <SC.JBSectionContent>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra sit elementum vulputate quam nec urna. Semper egestas pellentesque enim sit eros, risus viverra lorem integer. porttitor integer. Habitasse purus morbi cras sapien ullamcorper dolor et, ornare ipsum.
                </SC.JBSectionContent>
            </SC.JBSection>

            <ModalContextProvider>
                <NewCaseSection />
            </ModalContextProvider>

            <SC.JBSection>
                <SC.JBSectionTitle>Closed Cases</SC.JBSectionTitle>
                <SC.JBSectionContent>
                    <ClosedCasesList />
                </SC.JBSectionContent>
            </SC.JBSection>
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
            <JudgementProvider>
                <NewCaseModal />
            </JudgementProvider>
        </SC.NewCaseSection>
    )
}

const ClosedCasesList = () => {
    return (
        <SC.ClosedCasesList>
        </SC.ClosedCasesList>
    )
}


const JudgeInfo = () => {
    const { id } = useParams<{ id: string }>();
    const { useCommonGood } = useContext(APIContext);
    const { judge } = useCommonGood(id);

    const [expanded, setExpanded] = useState(false);

    const handleExpandClick = () => {
        setExpanded(!expanded);
    };

    const formatAddress = (address: string) => {
        if (address)
            return address.substr(0, 6) + '...' + address.substr(address.length - 4, address.length);
        return "";
    }

    return (judge) ? (
        <SC.JudgeInfoWrapper>
            <SC.ExpandButton expand={expanded} onClick={handleExpandClick} size="small" disableRipple={true} disableFocusRipple={true} >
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
