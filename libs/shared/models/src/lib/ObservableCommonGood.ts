import { ObservableCommonGoodContractState } from './ObservableCommonGoodState';
import { makeAutoObservable } from 'mobx';
import {
  CommonGoodRecord,
  CommonGoodMetadata,
  CommonGoodUpdate,
} from '@commongood/shared/schema';

type ObservableCommonGoodInterface = Omit<CommonGoodRecord, 'id'> &
  CommonGoodMetadata & {
    updates: CommonGoodUpdate[];
  };

export class ObservableCommonGood implements ObservableCommonGoodInterface {
  private record: CommonGoodRecord;
  private _state: ObservableCommonGoodContractState;
  metadata: CommonGoodMetadata;
  updates: CommonGoodUpdate[];

  constructor({
    record,
    metadata,
    updates,
  }: {
    record: CommonGoodRecord;
    metadata: CommonGoodMetadata;
    updates: CommonGoodUpdate[];
  }) {
    makeAutoObservable(this);
    this.record = record;
    this._state = new ObservableCommonGoodContractState(this.record);
    this.metadata = metadata;
    this.updates = updates;
  }

  get contractAddress() {
    return this.record.contractAddress;
  }

  // contract:
  get CID() {
    return this.record.CID;
  }

  get createdAt() {
    return this.record.createdAt;
  }

  get description() {
    return this.metadata.description;
  }

  get initialiser() {
    return this.record.initialiser;
  }

  get initiator() {
    return this.metadata.initiator;
  }

  get isRaising() {
    return this._state.isRaising;
  }

  get isWaitingForJudgment() {
    return this._state.isWaitingForJudgment;
  }

  get judgeAddress() {
    return this.record.judgeAddress;
  }

  get judgeInfo() {
    return this.metadata.judgeInfo;
  }

  get lastUpdateTime() {
    return this._state.lastUpdateTime;
  }

  get minPledge() {
    return this.record.minPledge;
  }

  get minPledgeDueTime() {
    return this.record.minPledgeDueTime;
  }

  get objectives() {
    return this.metadata.objectives;
  }

  get pledgerCount() {
    return this._state.pledgerCount;
  }

  get pledgeToken() {
    return this.metadata.pledgeToken;
  }

  get pledgeTokenAddress() {
    return this.record.pledgeTokenAddress;
  }

  get processDueTime() {
    return this.record.processDueTime;
  }

  get projectChannel() {
    return this.metadata.projectChannel;
  }

  get state() {
    return this._state.state;
  }

  get suggestedPledgeAmounts() {
    return this.metadata.suggestedPledgeAmounts;
  }

  get title() {
    return this.metadata.title;
  }

  get totalPledge() {
    return this._state.totalPledge;
  }

  get winner() {
    return this._state.winner;
  }

  get withdrawnPledgerCount() {
    return this._state.withdrawnPledgerCount;
  }
  get canWithdraw() {
    return this._state.canWithdraw;
  }
}
