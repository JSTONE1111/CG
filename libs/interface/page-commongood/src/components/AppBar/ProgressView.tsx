import { observer } from 'mobx-react-lite';
import * as SC from './style';
import { getPercentPledge } from '@commongood/shared/utils';
import { useCommonGood } from '@commongood/interface/components';

import { makeAutoObservable } from 'mobx';

// Why do we need to make this observable? I guess that it prevents some downstream components from rendering if just stageText or percentPledge ... change
// I'm not sure what is the problem you are seeing, or what you were expecting that is not happening?
// I guess you can indeed separate this into smaller components, the stage text and the percent Pledge.

// No problem, it was just a question.
// OK.

const useProgressViewDatasource = () => {
  const commonGood = useCommonGood();
  return makeAutoObservable({
    get stageText() {
      if (commonGood.isRaising) {
        return 'Raising stage';
      } else if (commonGood.failedRaising) {
        return 'Min pledge due time passed';
        // eslint-disable-next-line no-dupe-else-if
      } else if (commonGood.isWaitingForJudgment) {
        return 'Waiting for Judge verdict';
      } else if (commonGood.failedByJudge) {
        return 'Failed by Judge verdict';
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
  });
};

export const ProgressView = observer(() => {
  const { percentPledge, stageText, totalPledgers } =
    useProgressViewDatasource();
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
