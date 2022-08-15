import { makeAutoObservable } from 'mobx';
import { CommonGoodsStoreModel } from '@commongood/shared/models';
import { PledgeToCommonGoodStore } from './PledgeToCommonGoodStore';
import { AccountStore } from './AccountStore';
import { RefundStore } from './RefundStore';
import { ExitCommonGoodStore } from './ExitCommonGoodStore';
import { SubscribeStore } from './SubscribeStore';
import { SubgraphStore } from './SubgraphStore';
import { EOAStore } from './EOAStore';

declare global {
  interface Window {
    commonGoodStore?: CommonGoodStore;
  }
}

interface Resolver {
  accountStore: AccountStore;
  subgraphStore: SubgraphStore;
  commonGood: CommonGoodsStoreModel;
  eoaStore: EOAStore;
}

export class CommonGoodStore {
  resolver: Resolver;
  pledgeStore: PledgeToCommonGoodStore;
  exitStore: ExitCommonGoodStore;
  subscribeStore: SubscribeStore;

  constructor(resolver: Resolver) {
    makeAutoObservable(this);
    this.resolver = resolver;
    this.pledgeStore = new PledgeToCommonGoodStore(this);
    this.exitStore = new ExitCommonGoodStore(this);
    this.subscribeStore = new SubscribeStore(this);

    this.pledgeStore.task.onSuccess = async () => {
      await this.subgraphStore.commonGoodPageRefetchTask?.refetch();
    };

    if (typeof window !== 'undefined') {
      window.commonGoodStore = this;
    }
  }

  get userPledge() {
    const commonGoodId = this.commonGood.id;
    if (commonGoodId) {
      return this.eoaStore.pledges.find(
        (pledge) => pledge.commonGoodId === commonGoodId
      );
    }
    return;
  }

  get pledgeHistory() {
    const commonGoodId = this.commonGood.contractAddress;
    if (!commonGoodId) return [];
    return this.subgraphStore.CommonGoodPage?.pledgeEventRecords || [];
  }

  get subgraphStore() {
    return this.resolver.subgraphStore;
  }
  get commonGood() {
    return this.resolver.commonGood;
  }
  get accountStore() {
    return this.resolver.accountStore;
  }
  get refundStore() {
    return new RefundStore(this);
  }
  get contractAddress() {
    return this.commonGood.contractAddress;
  }
  get eoaStore() {
    return this.resolver.eoaStore;
  }
}
