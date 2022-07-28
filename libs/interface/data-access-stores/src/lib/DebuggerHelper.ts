import { makeAutoObservable } from 'mobx';
import { AccountStore, CommonGoodsStore } from '@commongood/shared/stores';
import { InterfaceEnv } from '@commongood/interface/schemas';
import { SerializedSubgraphQueries } from '@commongood/shared/subgraph-client';
import { ethers } from 'ethers';

interface Resolver {
  serializedQueries: SerializedSubgraphQueries;
  accountStore: AccountStore;
  commonGoodsStore: CommonGoodsStore;
  env: InterfaceEnv;
}
export class DebuggerHelper {
  resolver: Resolver;
  constructor(resolver: Resolver) {
    makeAutoObservable(this);
    this.resolver = resolver;
  }

  // TODO: DEBUG ONLY
  makeFail() {
    if (
      this.serializedQueries.CommonGoodPage?.commonGoodRecord
        .lastMilestoneEndDate
    ) {
      this.serializedQueries.CommonGoodPage.commonGoodRecord.lastMilestoneEndDate =
        new Date();
    }
  }
  // TODO: DEBUG ONLY
  topRaisedAmount() {
    if (this.serializedQueries.CommonGoodPage?.commonGoodRecord.milestones) {
      const lastMilestone =
        this.serializedQueries.CommonGoodPage?.commonGoodRecord.milestones[
          this.serializedQueries.CommonGoodPage?.commonGoodRecord.milestones
            .length - 1
        ];
      console.log({
        lastMilestone,
      });

      this.serializedQueries.CommonGoodPage.commonGoodRecord.raisedAmount =
        lastMilestone.minRaisedAmount.add(ethers.utils.parseEther('1000'));
    }
  }
  // TODO: DEBUG ONLY
  get lastMilestone() {
    if (this.serializedQueries.CommonGoodPage?.commonGoodRecord.milestones) {
      return this.serializedQueries.CommonGoodPage?.commonGoodRecord.milestones[
        this.serializedQueries.CommonGoodPage?.commonGoodRecord.milestones
          .length - 1
      ];
    }
    return undefined;
  }
  get serializedQueries() {
    return this.resolver.serializedQueries;
  }
}
