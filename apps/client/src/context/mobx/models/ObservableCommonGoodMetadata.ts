import { makeAutoObservable } from 'mobx';
import { CommonGoodMetadata, PledgeToken } from '../../../types';

export class ObservableCommonGoodMetadata implements CommonGoodMetadata {
  title: string;
  description: string;
  objectives: string;
  suggestedPledgeAmounts: string[];
  initiatorInfo?: string;
  projectChannel?: string;
  createdAt: Date;
  contractToken: PledgeToken;

  constructor(initialData: CommonGoodMetadata) {
    makeAutoObservable(this);
    this.title = initialData.title;
    this.description = initialData.description;
    this.objectives = initialData.objectives;
    this.suggestedPledgeAmounts = initialData.suggestedPledgeAmounts;
    this.initiatorInfo = initialData.initiatorInfo;
    this.projectChannel = initialData.projectChannel;
    this.createdAt = initialData.createdAt;
    this.contractToken = initialData.contractToken;
  }
}
