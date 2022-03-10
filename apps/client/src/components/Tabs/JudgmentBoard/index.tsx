import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { useContext } from 'react';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

import {
  ModalContext,
  ModalContextProvider,
  Web3Context,
  CommonGoodContext,
} from '../../../context';
import { JudgmentContext, JudgmentState, Verdict } from './JudgmentContext';
import { NewCaseModal } from '../../Modal/views/NewCaseModal';
import { VerdictModal } from '../../Modal/views/VerdictModal';

import { SafeDetails } from './SafeDetails';
import { CGCaseStatus, CGJudgment } from '../../../api/types';
import { getOwnersApproved } from '../../../api/Safe';

import { JudgeInfo } from './JudgeInfo';

import * as SC from './style';
import { formatAddress } from '../../../utils';
import { ExpandableSection } from './ExpandableSection';

/* cSpell:disable */
const dummyText =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra sit elementum vulputate quam nec urna. Semper egestas pellentesque enim sit eros, risus viverra lorem integer. Sit ipsum, at aenean massa arcu auctor consequat porttitor integer. Habitasse purus morbi cras sapien ullamcorper dolor et, ornare ipsum. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra sit elementum vulputate quam nec urna. Semper egestas pellentesque enim sit eros, risus viverra lorem integer. Sit ipsum, at aenean massa arcu auctor consequat porttitor. integer. Habitasse purus morbi cras sapien ullamcorper dolor et, ornare ipsum.';
/* cSpell:enable */

export const JudgmentBoardPanel = () => {
  const commonGood = useContext(CommonGoodContext);
  const safe = commonGood.safe;
  const judges = commonGood.judges;

  console.log({ safe });
  return (
    <SC.JudgmentBoardPanelWrapper>
      <ModalContextProvider>
        <CasesList title="Open Cases" statusFilters={[CGCaseStatus.OPEN]} />
      </ModalContextProvider>

      <ModalContextProvider>
        <NewCaseSection />
      </ModalContextProvider>

      <CasesList
        title="Closed Cases"
        statusFilters={[CGCaseStatus.ACCEPTED, CGCaseStatus.REJECTED]}
      />

      <SC.JBSection>
        <SC.JBSectionTitle>Project Judges</SC.JBSectionTitle>
        <SC.JBSectionContent>
          {safe ? (
            <SafeDetails safe={safe} />
          ) : (
            <JudgeInfo
              address={judges?.[0]?.address}
              name={judges?.[0]?.name}
            />
          )}
        </SC.JBSectionContent>
      </SC.JBSection>
      <SC.JBSeparator />
      <SC.JBSection>
        <SC.JBSectionTitle>How Judgment Works</SC.JBSectionTitle>
        <SC.JBSectionContent>{dummyText}</SC.JBSectionContent>
      </SC.JBSection>
    </SC.JudgmentBoardPanelWrapper>
  );
};

// TODO - duplicate

const NewCaseSection = () => {
  const { handleOpen } = useContext(ModalContext);

  return (
    <SC.NewCaseSection>
      <SC.JBSectionTitle></SC.JBSectionTitle>
      <SC.JBSectionContent>
        <SC.NewCaseButton
          disableRipple
          onClick={handleOpen}
          variant="text"
          startIcon={<AddCircleOutlineIcon />}
        >
          Add a new case
        </SC.NewCaseButton>
      </SC.JBSectionContent>
      <NewCaseModal />
    </SC.NewCaseSection>
  );
};

const CasesList: React.FC<{
  statusFilters: CGCaseStatus[];
  title: string;
}> = ({ statusFilters, title }) => {
  const commonGood = useContext(CommonGoodContext);
  const { useJudgments } = useContext(JudgmentContext);
  const judgments: JudgmentState = useJudgments(commonGood.address);
  const judgmentsArray: CGJudgment[] = Array.from(judgments, ([, v]) => v);
  const filteredCases: CGJudgment[] = judgments
    ? judgmentsArray.filter(
        (j) => j.status && statusFilters.indexOf(j.status) >= 0
      )
    : [];

  return filteredCases.length > 0 ? (
    <>
      {filteredCases.map((j, i) => (
        <SC.NewCaseSection key={j.id}>
          <SC.JBSectionTitle>{i === 0 ? title : null}</SC.JBSectionTitle>
          <SC.JBSectionContent>
            <CaseDetails judgment={j} />
          </SC.JBSectionContent>
        </SC.NewCaseSection>
      ))}
    </>
  ) : (
    <SC.NewCaseSection>
      <SC.JBSectionTitle>{title}</SC.JBSectionTitle>
      <SC.JBEmptySection>No {title} cases at the moment</SC.JBEmptySection>
    </SC.NewCaseSection>
  );
};

const CaseDetails: React.VFC<{ judgment: CGJudgment }> = ({ judgment }) => {
  const commonGood = useContext(CommonGoodContext);
  const { data, safe, judges } = commonGood;
  const judge = data.judge;
  const { context } = useContext(Web3Context);
  const { handleOpen } = useContext(ModalContext);
  const [verdicts, setVerdicts] = useState<Map<string, Verdict | undefined>>(
    new Map()
  );

  useEffect(() => {
    const updateVerdicts = async () => {
      const verdicts = new Map<string, Verdict | undefined>();
      let accepts: string[] = [],
        rejects: string[] = [];
      if (judgment.approveTx) {
        accepts = safe
          ? await getOwnersApproved(safe, judgment.approveTx!)
          : [judge];
      }
      if (judgment.rejectTx) {
        rejects = safe
          ? await getOwnersApproved(safe, judgment.rejectTx!)
          : [judge];
      }
      judges.forEach((j) => {
        if (accepts.includes(j.address))
          verdicts.set(j.address, Verdict.ACCEPT);
        else if (rejects.includes(j.address))
          verdicts.set(j.address, Verdict.REJECT);
        else verdicts.set(j.address, undefined);
      });
      setVerdicts(verdicts);
    };
    updateVerdicts();
  }, [judgment, judge, judges, safe]);

  // TODO - extract a common component for JudgeInfo and JudgeVerdict (replace verify button with verdict status/button)

  return (
    <SC.CaseDetailsWrapper>
      <SC.CaseWrapper>
        <SC.CaseDate>
          {moment(judgment.createdAt).format('DD/MM/YYYY')}
        </SC.CaseDate>
        <SC.CaseType>{judgment.caseType}</SC.CaseType>
        <SC.CaseInitiator>
          {formatAddress(judgment.judgeAddress)}
        </SC.CaseInitiator>
        <SC.CaseStatus>{judgment.status}</SC.CaseStatus>
        <SC.VerdictVisual>
          {Array.from(verdicts.values()).map((v, i) => (
            <SC.VerdictIndicator key={i} $status={v} />
          ))}
        </SC.VerdictVisual>
      </SC.CaseWrapper>
      <SC.JudgeVerdictList>
        {judges.map((j) => (
          <SC.JudgeInfoWrapper key={j.address}>
            <ExpandableSection
              tooltip={j.name || j.address}
              label={
                j.address === context.account
                  ? 'Me'
                  : j.name || formatAddress(j.address)
              }
            >
              {dummyText}
            </ExpandableSection>
            {verdicts.get(j.address) === undefined &&
            j.address === context.account ? (
              <SC.VerdictButton
                disableRipple
                onClick={() => handleOpen()}
                variant="outlined"
              >
                Verdict
              </SC.VerdictButton>
            ) : (
              <SC.VerdictStatus $status={verdicts.get(j.address)}>
                {verdicts.get(j.address) || 'No verdict'}
              </SC.VerdictStatus>
            )}
          </SC.JudgeInfoWrapper>
        ))}
      </SC.JudgeVerdictList>
      <VerdictModal judgment={judgment} />
    </SC.CaseDetailsWrapper>
  );
};
