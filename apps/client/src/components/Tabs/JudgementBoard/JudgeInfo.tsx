import { ModalContext, ModalContextProvider } from '../../Modal';
import VerifyJudgeModal from '../../Modal/views/VerifyJudgeModal';
import { CommonGoodContext } from '../../../context/CommonGoodContext';
import React, { useContext } from 'react';
import { formatAddress } from '../../../utils';
import { Web3Context } from '../../../web3/index';
import { ExpandableSection } from './ExpandableSection';
import * as SC from './style';

interface JudgeInfoProps {
  address: string;
}

export const JudgeInfo: React.VFC<JudgeInfoProps> = ({ address }) => {
  const commonGood = useContext(CommonGoodContext);
  const { context } = useContext(Web3Context);
  const judgesInfo = commonGood.data?.metadata?.judgesInfo || [];
  const judgeInfo = judgesInfo.find((j) => j.address === address);

  function renderVerificationStatus() {
    if (judgeInfo?.signature) {
      return <SC.VerifiedStatus verified>Verified</SC.VerifiedStatus>;
    } else if (address === context.account) {
      return (
        <ModalContextProvider>
          <>
            <ModalContext.Consumer>
              {({ handleOpen }) => (
                <SC.VerifyJudgeButton
                  disableRipple
                  variant="outlined"
                  onClick={handleOpen}
                >
                  Verify
                </SC.VerifyJudgeButton>
              )}
            </ModalContext.Consumer>
            <VerifyJudgeModal />
          </>
        </ModalContextProvider>
      );
    }
    return <SC.VerifiedStatus verified={false}>Not Verified</SC.VerifiedStatus>;
  }

  return address ? (
    <SC.JudgeInfoWrapper>
      <ExpandableSection tooltip={address} label={formatAddress(address)}>
        <SC.AboutLabel>About the judge:</SC.AboutLabel>
        <SC.AboutText>{judgeInfo?.info}</SC.AboutText>
      </ExpandableSection>
      {renderVerificationStatus()}
    </SC.JudgeInfoWrapper>
  ) : null;
};
