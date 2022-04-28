import { ObservableCommonGoodContractState } from './ObservableCommonGoodState';
import { ObservableCommonGoodMetadata } from './ObservableCommonGoodMetadata';
import { makeAutoObservable } from 'mobx';
import {
  CommonGoodContract,
  CommonGoodContractState,
  CommonGoodMetadata,
  CommonGoodUpdate,
} from '../../../types/CommonGoodTypes';

type CommonGoodHead = CommonGoodContract &
  CommonGoodContractState &
  CommonGoodMetadata & {
    address: string;
    updates: CommonGoodUpdate[];
  };

export class ObservableCommonGood implements CommonGoodHead {
  address: string;
  private _contract: CommonGoodContract;
  private _updates: CommonGoodUpdate[];
  private _state: ObservableCommonGoodContractState;
  private _metadata: CommonGoodMetadata;

  constructor({
    contractAddress,
    contract,
    state,
    metadata,
    updates,
  }: {
    contractAddress: string;
    contract: CommonGoodContract;
    state: CommonGoodContractState;
    metadata: CommonGoodMetadata;
    updates: CommonGoodUpdate[];
  }) {
    makeAutoObservable(this);
    this._contract = contract;
    this._state = new ObservableCommonGoodContractState(state, this._contract);
    this._metadata = metadata;
    this._updates = updates;
    this.address = contractAddress;
  }

  // contract:
  get contentId() {
    return this._contract.contentId;
  }

  get contractToken() {
    return this.metadata.contractToken;
  }

  get createdAt() {
    return this.metadata.createdAt;
  }

  get description() {
    return this.metadata.description;
  }

  get initialiser() {
    return this._contract.initialiser;
  }

  get initiatorInfo() {
    return this.metadata.initiatorInfo;
  }

  get isRaising() {
    return this._state.isRaising;
  }

  get isWaitingForJudgment() {
    return this._state.isWaitingForJudgment;
  }

  get judge() {
    return this._contract.judge;
  }

  get lastUpdateTime() {
    return this._state.lastUpdateTime;
  }

  get metadata() {
    return new ObservableCommonGoodMetadata(this._metadata);
  }

  get minPledge() {
    return this._contract.minPledge;
  }

  get minPledgeDueTime() {
    return this._contract.minPledgeDueTime;
  }

  get objectives() {
    return this.metadata.objectives;
  }

  get pledgerCount() {
    return this._state.pledgerCount;
  }

  get pledgeToken() {
    return this._contract.pledgeToken;
  }

  get processDueTime() {
    return this._contract.processDueTime;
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

  get updates() {
    return this._updates;
  }

  get winner() {
    return this._state.winner;
  }

  get withdrawnPledgerCount() {
    return this._state.withdrawnPledgerCount;
  }
}
