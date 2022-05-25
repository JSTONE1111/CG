import { observer } from 'mobx-react-lite';
import * as SC from './style';
import { useProgressViewDatasource } from '../../../context';

export const ProgressView = observer(() => {
  const { percentPledge, stageText, totalPledgers } =
    useProgressViewDatasource();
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
