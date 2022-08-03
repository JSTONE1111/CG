import { makeAutoObservable } from 'mobx';
import {
  PledgeHistory,
  SerializedSubgraphQueries,
} from '@commongood/shared/subgraph-client';
import {
  createCommonGoodsStoreModel,
  CommonGoodsStoreModel,
} from '@commongood/shared/models';
import { AccountStore } from './AccountStore';
import { CommonGoodStore } from './CommonGoodStore';
import { GetCommonGoodPageTask } from './queries';

interface Resolver {
  accountStore: AccountStore;
  serializedQueries: SerializedSubgraphQueries;
}

export class CommonGoodsStore {
  resolver: Resolver;
  constructor(resolver: Resolver) {
    makeAutoObservable(this);
    this.resolver = resolver;
  }
  get serializedQueries() {
    return this.resolver.serializedQueries;
  }
  get CommonGoodPage() {
    return this.serializedQueries.CommonGoodPage;
  }
  get CommonGoodList() {
    return this.serializedQueries.CommonGoodList;
  }

  private createStore = (
    commonGood: CommonGoodsStoreModel,
    pledgeHistory: PledgeHistory
  ) => {
    const getRefetchTask = () =>
      this.getRefetchTask(commonGood.contractAddress);
    return new CommonGoodStore({
      ...this.resolver,
      get refetchTask() {
        return getRefetchTask();
      },
      commonGood,
      pledgeHistory,
    });
  };

  get stores(): CommonGoodStore[] {
    if (this.CommonGoodPage) {
      return [
        this.createStore(
          createCommonGoodsStoreModel(this.CommonGoodPage.commonGoodRecord),
          this.CommonGoodPage.pledgeEventRecords
        ),
      ];
    } else if (this.CommonGoodList) {
      return this.CommonGoodList.map((commonGood) =>
        this.createStore(createCommonGoodsStoreModel(commonGood), [])
      );
    }
    return [];
  }

  get commonGoodStore() {
    return this.stores.find(
      (s) =>
        s.contractAddress ===
        this.CommonGoodPage?.commonGoodRecord.contractAddress
    );
  }
  getRefetchTask = (contractAddress: string) =>
    new GetCommonGoodPageTask({
      contractAddress: contractAddress,
    });
}
