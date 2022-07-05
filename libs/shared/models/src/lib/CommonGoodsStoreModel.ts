/* eslint-disable @typescript-eslint/no-empty-function */
import { makeAutoObservable } from 'mobx';
import { now as mobxNow } from 'mobx-utils';
import {
  FUND_RAISING,
  FUND_RAISING_TIMED_OUT,
  JUDGE_EVALUATION_TIMED_OUT,
  JUDGE_FAILED_PROJECT,
  // JUDGE_APPROVED,
  // FUNDS_CLAIMED,
} from '@commongood/shared/schema';
import { CommonGoodRecordFragment } from '@commongood/shared/subgraph-client';

const getKeys = <O extends object>(obj: O) =>
  Object.keys(obj) as unknown as (keyof O)[];

export type CommonGoodsStoreModel = ReturnType<
  typeof createCommonGoodsStoreModel
>;

export const createCommonGoodsStoreModel = (
  record: CommonGoodRecordFragment
) => {
  const observableRecord = makeAutoObservable({
    ...record,
  });

  const updateWith = (payload: Partial<Readonly<CommonGoodRecordFragment>>) => {
    const _update = <K extends keyof CommonGoodRecordFragment>(
      key: K,
      value: CommonGoodRecordFragment[K]
    ) => {
      observableRecord[key] = value;
    };
    getKeys(payload).forEach((key) => {
      const value = payload[key];
      if (value) {
        _update(key, value);
      }
    });
  };

  return makeAutoObservable({
    ...observableRecord,
    get isInFundRaisingWindow() {
      return observableRecord.fundingDueAt.getTime() > mobxNow(1000);
    },

    get isPastFundRaisingWindow() {
      return observableRecord.fundingDueAt.getTime() < mobxNow(1000);
    },

    get isRaising() {
      return mobxNow(1000) < observableRecord.fundingDueAt.getTime();
    },

    get failedRaising() {
      return (
        mobxNow(1000) > observableRecord.fundingDueAt.getTime() &&
        observableRecord.state === FUND_RAISING_TIMED_OUT
      );
    },

    get isWaitingForJudgment() {
      return (
        mobxNow(1000) > observableRecord.fundingDueAt.getTime() &&
        mobxNow(1000) < observableRecord.verdictDueAt.getTime() &&
        observableRecord.state === FUND_RAISING
      );
    },

    get failedByJudge() {
      return observableRecord.state === JUDGE_FAILED_PROJECT;
    },

    get lastUpdateTime() {
      return observableRecord.lastUpdateTime;
    },

    get pledgerCount() {
      return observableRecord.pledgerCount;
    },

    /**
     * Determining the stage and state of a contract needs to be calculated each time.
     * We should not rely on the contract to get its state because the state is only calculated on contract calls.
     * A new state needs to be calculated continuously by the model.
     */
    get state() {
      if (this.isRaising || this.isWaitingForJudgment) {
        return FUND_RAISING;
      } else if (observableRecord.state === FUND_RAISING) {
        if (observableRecord.fundingDueAt.getTime() >= mobxNow(1000)) {
          return FUND_RAISING_TIMED_OUT;
        } else {
          return JUDGE_EVALUATION_TIMED_OUT;
        }
      } else {
        return observableRecord.state;
      }
    },

    get canWithdraw() {
      switch (observableRecord.state) {
        case JUDGE_FAILED_PROJECT:
        case FUND_RAISING_TIMED_OUT:
        case JUDGE_EVALUATION_TIMED_OUT: {
          return true;
        }
        default:
          return false;
      }
    },
    updateWith,
  });
};
