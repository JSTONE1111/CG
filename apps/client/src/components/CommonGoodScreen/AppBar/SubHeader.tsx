import * as React from 'react';
import { AlertIcon, ShareIcon } from './images';
import * as SC from './style';
import { ProgressView } from './ProgressView';
import { Observer } from 'mobx-react-lite';
import { PledgeModalButton } from './PledgeModalButton';
import { RefundModalButton } from './RefundModalButton';
import { useCommonGood } from '../../../context';

export const SubHeader = () => {
  const commonGood = useCommonGood();
  return (
    <SC.SubHeaderToolbar>
      <SC.SubHeaderLeftSideWrapper>
        <Observer>
          {() => <SC.Title>{commonGood.metadata?.title || ''}</SC.Title>}
        </Observer>
        <SC.RaisingStageWrapper>
          <ProgressView />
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
        <PledgeModalButton />;
        <RefundModalButton />;
        <SC.JoinButton variant="outlined">Join The Community</SC.JoinButton>
      </SC.SubHeaderRightSideWrapper>
    </SC.SubHeaderToolbar>
  );
};
