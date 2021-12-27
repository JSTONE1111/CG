import moment from 'moment';
import { useContext } from 'react';
import { CommonGoodContext } from 'context/CommonGoodContext';
import { Web3Context } from '../../web3';
import { ModalContext } from '../Modal';
import { PledgeModal } from '../Modal/views';
import { ModalContextProvider } from 'components/Modal';
import { AlertIcon, Logo, ShareIcon } from './images';
import * as SC from './style';

enum Status {
  PROCESS_ACTIVE,
  PROCESS_SUCCESS,
  PROCESS_FAILURE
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
  const { metadata, minPledge, totalPledge, status, minPledgeDueTime, processDueTime } = commonGood.state;
  const { handleOpen } = useContext(ModalContext);

  const percentPledge = Number(totalPledge) / Number(minPledge);

  const checkActive = (): boolean => {
    if (!status) return true;

    const currentStatus: Status = Number(status);

    if (currentStatus !== Status.PROCESS_ACTIVE) {
      console.warn('Process not active!');
      return false;
    }

    const currentTime = moment();
    console.log(
      `current time: ${currentTime.toLocaleString()}, processDueTime time: ${moment
        .unix(processDueTime)
        .toLocaleString()}, minPledgeDueTime time: ${moment.unix(minPledgeDueTime).toLocaleString()}, `
    );
    if (currentTime.isAfter(moment.unix(processDueTime))) {
      console.warn('Process due time passed');
      return false;
    }

    if (currentTime.isAfter(moment.unix(minPledgeDueTime)) && percentPledge < 1) {
      console.warn('Min pledge not met');
      return false;
    }

    return true;
  };

  return (
    <SC.SubHeaderToolbar>
      <SC.SubHeaderLeftSideWrapper>
        <SC.Title>{metadata?.title}</SC.Title>
        <SC.RaisingStageWrapper>
          <SC.RaisingStageKey>Raising Stage</SC.RaisingStageKey>
          <SC.RaisingStageValue medium={false}>{`${percentPledge * 100}% Pledged`}</SC.RaisingStageValue>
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
        {checkActive() ? (
          <SC.PledgeButton variant="contained" onClick={handleOpen}>
            Pledge To This Project
          </SC.PledgeButton>
        ) : (
          <SC.PledgeButton variant="contained">Refund</SC.PledgeButton>
        )}
        <SC.JoinButton variant="outlined">Join The Community</SC.JoinButton>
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
