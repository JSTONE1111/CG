import { useMemo } from 'react';
import { makeAutoObservable } from 'mobx';
import { observer } from 'mobx-react-lite';
import * as SC from './style';
import { getPercentPledge, useCommonGood } from '../../../context';

export const ProgressView = observer(() => {
  const commonGood = useCommonGood();
  const { stageText, percentPledge, totalPledgers } = useMemo(
    () =>
      makeAutoObservable({
        get stageText() {
          if (commonGood.isRaising || commonGood.isWaitingForJudgment) {
            return 'Raising stage';
          } else if (commonGood.state === 'FAILED_TIMEOUT_MIN_PLEDGE') {
            return 'Min pledge due time passed';
          } else {
            return 'Process due time passed';
          }
        },
        get percentPledge() {
          return getPercentPledge(commonGood);
        },
        get totalPledgers() {
          return commonGood.pledgerCount;
        },
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  console.log('Percent', { percentPledge });
  return (
    <>
      <SC.RaisingStageKey>{stageText}</SC.RaisingStageKey>
      <SC.RaisingStageProgress
        variant="determinate"
        value={Math.min(percentPledge, 100)}
      />
      <SC.RaisingStageValue medium={false}>{`${percentPledge.toFixed(
        2
      )}% Pledged / ${totalPledgers} pledgers`}</SC.RaisingStageValue>
    </>
  );
});
