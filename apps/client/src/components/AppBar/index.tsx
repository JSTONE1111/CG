import moment from 'moment';
import { useContext, useEffect, useState } from 'react';
import {
  ModalContextProvider,
  ModalContext,
  Web3Context,
  CommonGoodContext,
} from '../../context';
import { PledgeModal } from '../Modal/views';

import { AlertIcon, Logo, ShareIcon } from './images';
import * as SC from './style';
import VerifyJudgeModal from '../Modal/views/VerifyJudgeModal';
import { useCommonGoodProcessQuery } from '../../generated/subgraph';
import { RefundPledgeModal } from '../Modal/views/RefundPledgeModal';

enum Status {
  PROCESS_ACTIVE,
  PROCESS_SUCCESS,
  PROCESS_FAILURE,
}

const Header = () => {
  const { connectToMetaMask, context } = useContext(Web3Context);
  const buttonText = context?.active ? 'Disconnect' : 'Connect Your Wallet';

  return (
    <SC.HeaderToolbar>
      <SC.HeaderLogoWrapper to="/">
        <Logo />
      </SC.HeaderLogoWrapper>

      <SC.HeaderNavWrapper>
        <SC.NavItem href="#" underline="none">
          Initiate CG
        </SC.NavItem>
        <SC.NavItem href="#" underline="none">
          How it works
        </SC.NavItem>
      </SC.HeaderNavWrapper>

      <SC.HeaderButton variant="contained" onClick={connectToMetaMask}>
        {buttonText}
      </SC.HeaderButton>
    </SC.HeaderToolbar>
  );
};

const SubHeader = () => {
  const commonGood = useContext(CommonGoodContext);
  const { data: commonGoodSgData } = useCommonGoodProcessQuery({
    skip: !commonGood.address,
    variables: { id: commonGood.address.toLowerCase() },
  });
  const {
    metadata,
    minPledge,
    totalPledge,
    status,
    minPledgeDueTime,
    processDueTime,
  } = commonGood.data;
  const { pledges } = commonGoodSgData?.commonGoodProcess || {};
  const totalPledgers = pledges?.length || 0;
  const { handleOpen } = useContext(ModalContext);
  const [acceptingPledges, setAcceptingPledges] = useState(false);
  const [stage, setStage] = useState('Raising stage');
  const { context, judgeSuccess } = useContext(Web3Context);
  const isPledger =
    pledges?.some(
      (pledge) => pledge.pledger === context.account?.toLowerCase()
    ) || false;

  useEffect(() => {
    const currentStatus: Status = Number(status);

    console.log(`Process status: ${currentStatus}`);
    if (currentStatus === Status.PROCESS_ACTIVE) {
      setStage('Raising stage');
      setAcceptingPledges(true);
    }

    const currentTime = moment();
    console.log(
      `current time: ${currentTime.toLocaleString()}, processDueTime time: ${moment
        .unix(processDueTime)
        .toLocaleString()}, minPledgeDueTime time: ${moment
        .unix(minPledgeDueTime)
        .toLocaleString()}, `
    );

    if (currentTime.isAfter(moment.unix(minPledgeDueTime))) {
      setStage('Min pledge due time passed');
      setAcceptingPledges(false);
    }

    if (currentTime.isAfter(moment.unix(processDueTime))) {
      setStage('Process due time passed');
      setAcceptingPledges(false);
    }
  }, [minPledgeDueTime, processDueTime, status]);

  const percentPledge =
    100 * (minPledge > 0 ? Number(totalPledge) / Number(minPledge) : 1);

  function renderCTA() {
    const judgesInfo = commonGood.data?.metadata?.judgesInfo || [];
    const judgeInfo = judgesInfo.find((j) => j.address === context.account);
    const isConnectedAccountJudge = context.account
      ? (commonGood.judges || [])
          .map((j) => j.address)
          .includes(context.account)
      : false;
    console.log({ judgeInfo, judgesInfo, isConnectedAccountJudge });
    if (isConnectedAccountJudge && !judgeInfo?.signature) {
      return (
        <ModalContextProvider>
          <>
            <ModalContext.Consumer>
              {({ handleOpen }) => (
                <SC.PledgeButton variant="contained" onClick={handleOpen}>
                  Verify
                </SC.PledgeButton>
              )}
            </ModalContext.Consumer>
            <VerifyJudgeModal />
          </>
        </ModalContextProvider>
      );
    } else if (acceptingPledges) {
      return (
        <SC.PledgeButton
          variant="contained"
          onClick={handleOpen}
          disabled={!context.active}
        >
          Pledge To This Project
        </SC.PledgeButton>
      );
    } else if (isPledger) {
      return (
        <ModalContextProvider>
          <>
            <ModalContext.Consumer>
              {({ handleOpen }) => (
                <SC.PledgeButton
                  variant="contained"
                  onClick={() => {
                    handleOpen();
                  }}
                >
                  Refund
                </SC.PledgeButton>
              )}
            </ModalContext.Consumer>
            <RefundPledgeModal />
          </>
        </ModalContextProvider>
      );
    }
    return null;
  }

  return (
    <SC.SubHeaderToolbar>
      <SC.SubHeaderLeftSideWrapper>
        <SC.Title>{metadata?.title}</SC.Title>
        <SC.RaisingStageWrapper>
          <SC.RaisingStageKey>{stage}</SC.RaisingStageKey>
          <SC.RaisingStageProgress
            variant="determinate"
            value={Math.min(percentPledge, 100)}
          />
          <SC.RaisingStageValue medium={false}>{`${percentPledge.toFixed(
            2
          )}% Pledged / ${totalPledgers} pledgers`}</SC.RaisingStageValue>
        </SC.RaisingStageWrapper>
      </SC.SubHeaderLeftSideWrapper>

      <SC.SubHeaderRightSideWrapper>
        <SC.IconButtonsWrapper>
          <SC.IconButton disableRipple startIcon={<ShareIcon />}>
            Share
          </SC.IconButton>
          <SC.IconButton disableRipple startIcon={<AlertIcon />}>
            Subscribe
          </SC.IconButton>
        </SC.IconButtonsWrapper>
        {renderCTA()}
        {isPledger ? (
          <SC.JoinButton variant="outlined">Join The Community</SC.JoinButton>
        ) : null}
      </SC.SubHeaderRightSideWrapper>
      <PledgeModal />
    </SC.SubHeaderToolbar>
  );
};

const AppBar = () => {
  return (
    <SC.AppBarWrapper>
      <Header />
      <ModalContextProvider>
        <SubHeader />
      </ModalContextProvider>
    </SC.AppBarWrapper>
  );
};

export default AppBar;
