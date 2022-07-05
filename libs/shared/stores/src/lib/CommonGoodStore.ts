import { GetCommonGoodQueryTask } from './queries/GetCommonGoodQueryTask';
import { makeAutoObservable } from 'mobx';
import {
  CommonGoodsStoreModel,
  createCommonGoodsStoreModel,
} from '@commongood/shared/models';
import { CommonGoodUpdate } from '@commongood/shared/schema';
import { PledgeToCommonGoodStore } from './PledgeToCommonGoodStore';
import { AccountStore } from './AccountStore';
import { RefundStore } from './RefundStore';
import { VerdictStore } from './VerdictStore';
import { UserStore } from './UserStore';
import { commonGoodRecordFragmentSchema } from '@commongood/shared/subgraph-client';

declare global {
  interface Window {
    commonGoodStore?: CommonGoodStore;
  }
}

interface Resolver {
  accountStore: AccountStore;
  refetchTask: GetCommonGoodQueryTask;
  commonGood: CommonGoodsStoreModel;
}

export class CommonGoodStore {
  pledgeStore: PledgeToCommonGoodStore;
  resolver: Resolver;

  constructor(resolver: Resolver) {
    makeAutoObservable(this);
    this.resolver = resolver;
    this.resolver.refetchTask.onSuccess = async (data) => {
      this.resolver.commonGood.updateWith(
        createCommonGoodsStoreModel(commonGoodRecordFragmentSchema.parse(data))
      );
    };
    this.pledgeStore = new PledgeToCommonGoodStore(
      this,
      this.resolver.accountStore
    );
    this.pledgeStore.task.onSuccess = async () => {
      this.resolver.refetchTask.refetch();
    };

    if (typeof window !== 'undefined') {
      window.commonGoodStore = this;
    }
  }

  get userPledges(): UserStore['pledges'] {
    const commonGoodId = this.commonGood.contractAddress;
    if (!commonGoodId) return [];
    const pledges = this.accountStore.userStore.pledges;
    if (!pledges || pledges.length === 0) return [];
    return (
      pledges.filter((pledge) => pledge.commonGoodId === commonGoodId) || []
    );
  }

  get updates(): CommonGoodUpdate[] {
    // TODO: get that out of the Page Query
    return [];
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
  get verdictStore() {
    return new VerdictStore(this, this.accountStore);
  }
  get contractAddress() {
    return this.commonGood.contractAddress;
  }
}
