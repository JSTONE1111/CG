import moment from "moment";
import React, { useEffect, useState } from "react";
import { useContext } from "react";
import { useParams } from "react-router";
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

import { CommonGoodContext } from "context/CommonGoodContext";
import { ModalContext, ModalContextProvider } from "components/Modal";
import { JudgementContext, JudgementState, Verdict} from "./JudgementContext";
import { NewCaseModal } from "components/Modal/views/NewCaseModal";
import { VerdictModal } from "components/Modal/views/VerdictModal";

import { SafeDetails } from "./SafeDetails";
import { Web3Context } from "../../../web3";
import { CGCaseStatus, CGJudgement } from "api/types";
import { getOwnersApproved } from "api/Safe";

import { JudgeInfo } from "./JudgeInfo";

import * as SC from "./style";
import { formatAddress } from "utils";
import { ExpandableSection } from "./ExpandableSection";




export const JudgementBoardPanel = () => {
    const commonGood = useContext(CommonGoodContext);
    const { judge, safe } = commonGood.state;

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
                    {safe ? <SafeDetails safe={safe}/> : <JudgeInfo address={judge} />}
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

const CasesList: React.VFC<{ statusFilters: CGCaseStatus[], title: string }> = ({ statusFilters, title }) => {
    const { id } = useParams<{ id: string }>();
    const { useJudgements } = useContext(JudgementContext);
    const judgements: JudgementState = useJudgements(id);
    const judgementsArray: CGJudgement[] = Array.from(judgements, ([, v]) => v);
    const filteredCases: CGJudgement[] = judgements ? judgementsArray.filter(j => (j.status) && statusFilters.indexOf(j.status) >= 0) : [];

    
    return (
      <React.Fragment>
        {filteredCases.length > 0 ? (
          filteredCases.map((j, i) => (
            <SC.NewCaseSection key={j.id}>
              <SC.JBSectionTitle>{i === 0 ? title : null}</SC.JBSectionTitle>
              <SC.JBSectionContent>
                <CaseDetails judgement={j} />
              </SC.JBSectionContent>
            </SC.NewCaseSection>
          ))
        ) : (
          <SC.NewCaseSection>
            <SC.JBSectionTitle>{title}</SC.JBSectionTitle>
            <SC.JBEmptySection>No {title} cases at the moment</SC.JBEmptySection>
          </SC.NewCaseSection>
        )}
      </React.Fragment>
    );
}

const CaseDetails: React.VFC<{ judgement: CGJudgement }> = ({ judgement }) => {
    const commonGood = useContext(CommonGoodContext);
    const { judge, safe, judges } = commonGood.state;
    const { context } = useContext(Web3Context);
    const { handleOpen } = useContext(ModalContext);
    const [verdicts, setVerdicts] = useState<Map<string, Verdict | undefined>>(new Map());

    useEffect(() => {
        const updateVerdicts = async () => {
            const verdicts = new Map<string, Verdict | undefined>();
            let accepts: string[] = [], rejects: string[] = [];
            if (judgement.approveTx) {
                accepts = safe ? await getOwnersApproved(safe, judgement.approveTx!) : [judge];
            }
            if (judgement.rejectTx) {
                rejects = safe ? await getOwnersApproved(safe, judgement.rejectTx!) : [judge];
            }
            judges.forEach(j => {
                if (accepts.includes(j)) verdicts.set(j, Verdict.ACCEPT);
                else if (rejects.includes(j)) verdicts.set(j, Verdict.REJECT);
                else verdicts.set(j, undefined);
            });
            setVerdicts(verdicts);
        };
        updateVerdicts();
    }, [judgement, judge, judges, safe]);

    // TODO - extract a common component for JudgeInfo and JudgeVerdict (replact verify button with verdict status/button)

    return (
        <SC.CaseDetailsWrapper>
            <SC.CaseWrapper>
                <SC.CaseDate>{moment(judgement.createdAt).format("DD/MM/YYYY")}</SC.CaseDate>
                  <SC.CaseType>{judgement.caseType}</SC.CaseType>
                  <SC.CaseInitiator>
                    {formatAddress(judgement.judgeAddress)}
                  </SC.CaseInitiator>
                  <SC.CaseStatus>{judgement.status}</SC.CaseStatus>
                  <SC.VerdictVisual>{Array.from(verdicts.values()).map((v, i) => (<SC.VerdictIndicator key={i} $status={v} />))}</SC.VerdictVisual>
                </SC.CaseWrapper>
            <SC.JudgeVerdictList>
                { judges.map((j) => (
                    <SC.JudgeInfoWrapper key={j}>
                        <ExpandableSection tooltip={j} label={(j === context.account) ? "Me" : formatAddress(j)}>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra sit elementum vulputate quam nec urna. Semper egestas pellentesque enim sit eros, risus viverra lorem integer. Sit ipsum, at aenean massa arcu auctor consequat porttitor integer. Habitasse purus morbi cras sapien ullamcorper dolor et, ornare ipsum.
                        </ExpandableSection>                        
                        { ((verdicts.get(j) === undefined) && (j === context.account)) ? (
                            <SC.VerdictButton
                            disableRipple
                            onClick={() => handleOpen()}
                            variant="outlined"
                            >
                            Verdict
                            </SC.VerdictButton>
                            ) : (
                            <SC.VerdictStatus $status={verdicts.get(j)}>
                                {verdicts.get(j) || "No verdict"}
                            </SC.VerdictStatus>
                            )}
                    </SC.JudgeInfoWrapper>
                ))}
            </SC.JudgeVerdictList>
            <VerdictModal judgement={judgement}/>
        </SC.CaseDetailsWrapper>
    )
}
