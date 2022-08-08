import { GetCommonGoodPageTask } from './queries/GetCommonGoodPageTask';
import { makeAutoObservable } from 'mobx';
import { CommonGoodsStoreModel } from '@commongood/shared/models';
import { PledgeToCommonGoodStore } from './PledgeToCommonGoodStore';
import { AccountStore } from './AccountStore';
import { RefundStore } from './RefundStore';
import { EOAStore } from './EOAStore';
import { PledgeHistory } from '@commongood/shared/subgraph-client';
import { ExitCommonGoodStore } from './ExitCommonGoodStore';
import { SubscribeStore } from './SubscribeStore';

declare global {
  interface Window {
    commonGoodStore?: CommonGoodStore;
  }
}

interface Resolver {
  accountStore: AccountStore;
  refetchTask: GetCommonGoodPageTask;
  commonGood: CommonGoodsStoreModel;
  pledgeHistory: PledgeHistory;
}

export class CommonGoodStore {
  pledgeStore = new PledgeToCommonGoodStore(this);
  exitStore = new ExitCommonGoodStore(this);
  subscribeStore = new SubscribeStore(this);
  resolver: Resolver;

  constructor(resolver: Resolver) {
    makeAutoObservable(this);
    this.resolver = resolver;
    this.resolver.refetchTask.onSuccess = async (_) => {
      // TODO: this is a hack to make the store update when the pledge history changes
      // await this.resolver.commonGood.updateWith(
      //   createCommonGoodsStoreModel(commonGoodRecordFragmentSchema.parse(data))
      // );
    };
    this.pledgeStore.task.onSuccess = async () => {
      await this.resolver.refetchTask.refetch();
    };

    if (typeof window !== 'undefined') {
      window.commonGoodStore = this;
    }
  }

  get userPledges(): EOAStore['pledges'] {
    const commonGoodId = this.commonGood.contractAddress;
    if (!commonGoodId) return [];
    const pledges = this.accountStore.eoaStore.pledges;
    if (!pledges || pledges.length === 0) return [];
    return (
      pledges.filter((pledge) => pledge.commonGoodId === commonGoodId) || []
    );
  }

  get pledgeHistory() {
    return this.resolver.pledgeHistory;
  }

  get commonGood() {
    return this.resolver.commonGood;
  }
  get accountStore() {
    return this.resolver.accountStore;
  }
  get refundStore() {
    return new RefundStore(this, this.accountStore);
  }
  get contractAddress() {
    return this.commonGood.contractAddress;
  }
  get userPledge() {
    return this.accountStore.eoaStore.pledges.find(
      (pledge) => pledge.commonGoodId === this.contractAddress
    );
  }
}
