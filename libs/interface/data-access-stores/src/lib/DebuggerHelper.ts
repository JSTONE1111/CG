import { makeAutoObservable } from 'mobx';
import {
  AccountStore,
  CommonGoodsStore,
  SubgraphStore,
} from '@commongood/shared/stores';
import { InterfaceEnv } from '@commongood/interface/schemas';
import { ethers } from 'ethers';

interface Resolver {
  subgraphStore: SubgraphStore;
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
      this.subgraphStore.CommonGoodPage?.commonGoodRecord.lastMilestoneEndDate
    ) {
      this.subgraphStore.CommonGoodPage.commonGoodRecord.lastMilestoneEndDate =
        new Date();
    }
  }
  // TODO: DEBUG ONLY
  topRaisedAmount() {
    if (this.subgraphStore.CommonGoodPage?.commonGoodRecord.milestones) {
      const lastMilestone =
        this.subgraphStore.CommonGoodPage?.commonGoodRecord.milestones[
          this.subgraphStore.CommonGoodPage?.commonGoodRecord.milestones
            .length - 1
        ];
      console.log({
        lastMilestone,
      });

      this.subgraphStore.CommonGoodPage.commonGoodRecord.raisedAmount =
        lastMilestone.minRaisedAmount.add(ethers.utils.parseEther('1000'));
    }
  }
  // TODO: DEBUG ONLY
  get lastMilestone() {
    if (this.subgraphStore.CommonGoodPage?.commonGoodRecord.milestones) {
      return this.subgraphStore.CommonGoodPage?.commonGoodRecord.milestones[
        this.subgraphStore.CommonGoodPage?.commonGoodRecord.milestones.length -
          1
      ];
    }
    return undefined;
  }
  get subgraphStore() {
    return this.resolver.subgraphStore;
  }
}
