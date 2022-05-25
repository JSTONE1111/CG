import { useLocalObservable } from 'mobx-react-lite';
import { makeAutoObservable } from 'mobx';
import {
  PledgeToCommonGoodStore,
  RefundStore,
} from '@commongood/shared/stores';
import { useAccountStore } from './RootProvider';
import { useCommonGood, useCommonGoodStore } from './CommonGoodProvider';
import { getPercentPledge } from '@commongood/shared/utils';

export const useProgressViewDatasource = () => {
  const commonGood = useCommonGood();
  return makeAutoObservable({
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
  });
};

export const useCommonGoodRefundable = () => {
  const accountStore = useAccountStore();
  const commonGood = useCommonGood();
  return useLocalObservable(() => new RefundStore(commonGood, accountStore));
};

export const usePledgeToCommonTask = () => {
  const commonGoodStore = useCommonGoodStore();
  const accountStore = useAccountStore();
  return useLocalObservable(
    () => new PledgeToCommonGoodStore(commonGoodStore, accountStore)
  );
};
