import { makeAutoObservable } from 'mobx';
import { now as mobxNow } from 'mobx-utils';
import { CommonGoodRecord } from '@commongood/shared/schema';

export class ObservableCommonGoodContractState
  implements Pick<CommonGoodRecord, 'state'>
{
  private record: CommonGoodRecord;
  constructor(record: CommonGoodRecord) {
    makeAutoObservable(this);
    this.record = record;
  }

  minPledgeDueTimePassed() {
    return this.record.minPledgeDueTime.getDate() > mobxNow(1000);
  }

  get isRaising() {
    return this.record.minPledgeDueTime.getDate() < mobxNow(1000);
  }

  get isWaitingForJudgment() {
    return this.record.processDueTime.getDate() < mobxNow(1000);
  }

  get lastUpdateTime() {
    return this.record.lastUpdateTime;
  }

  get pledgerCount() {
    return this.record.pledgerCount;
  }

  /**
   * Determining the stage and state of a contract needs to be calculated each time.
   * We should not rely on the contract to get its state because the state is only calculated on contract calls.
   * A new state needs to be calculated continuously by the model.
   */
  get state():
    | 'ACTIVE'
    | 'SUCCESS'
    | 'FAILED_JUDGE'
    | 'FAILED_TIMEOUT_PROCESS'
    | 'FAILED_TIMEOUT_MIN_PLEDGE' {
    if (this.isRaising || this.isWaitingForJudgment) {
      return 'ACTIVE';
    } else if (this.record.state === 'ACTIVE') {
      if (this.record.minPledgeDueTime.getDate() >= mobxNow(1000)) {
        return 'FAILED_TIMEOUT_PROCESS';
      } else {
        return 'FAILED_TIMEOUT_PROCESS';
      }
    } else {
      return this.record.state;
    }
  }

  get totalPledge() {
    return this.record.totalPledge;
  }

  get winner() {
    return this.record.winner;
  }

  get withdrawnPledgerCount() {
    return this.record.withdrawnPledgerCount;
  }

  get canWithdraw() {
    switch (this.state) {
      case 'FAILED_JUDGE':
      case 'FAILED_TIMEOUT_MIN_PLEDGE':
      case 'FAILED_TIMEOUT_PROCESS': {
        return true;
      }
      default:
        return false;
    }
  }
}
