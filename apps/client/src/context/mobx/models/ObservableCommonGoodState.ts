import { makeAutoObservable } from 'mobx';
import { now as mobxNow } from 'mobx-utils';
import { CommonGoodContractState, CommonGoodContract } from './../../../types';

export class ObservableCommonGoodContractState
  implements CommonGoodContractState
{
  private _contract: CommonGoodContract;
  private _dataFeed: CommonGoodContractState;
  constructor(
    initialData: CommonGoodContractState,
    contract: CommonGoodContract
  ) {
    makeAutoObservable(this);
    this._contract = contract;
    this._dataFeed = initialData;
  }

  minPledgeDueTimePassed() {
    return this._contract.minPledgeDueTime.getDate() > mobxNow(1000);
  }

  get isRaising() {
    return this._contract.minPledgeDueTime.getDate() < mobxNow(1000);
  }

  get isWaitingForJudgment() {
    return this._contract.processDueTime.getDate() < mobxNow(1000);
  }

  get lastUpdateTime() {
    return this._dataFeed.lastUpdateTime;
  }

  get pledgerCount() {
    return this._dataFeed.pledgerCount;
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
    } else if (this._dataFeed.state === 'ACTIVE') {
      if (this._contract.minPledgeDueTime.getDate() >= mobxNow(1000)) {
        return 'FAILED_TIMEOUT_PROCESS';
      } else {
        return 'FAILED_TIMEOUT_PROCESS';
      }
    } else {
      return this._dataFeed.state;
    }
  }

  get totalPledge() {
    return this._dataFeed.totalPledge;
  }

  get winner() {
    return this._dataFeed.winner;
  }

  get withdrawnPledgerCount() {
    return this._dataFeed.withdrawnPledgerCount;
  }
}
