import { makeAutoObservable } from 'mobx';
import { SerializedSubgraphQueries } from '@commongood/shared/subgraph-client';
import {
  createCommonGoodsStoreModel,
  CommonGoodsStoreModel,
} from '@commongood/shared/models';
import { AccountStore } from './AccountStore';
import { CommonGoodStore } from './CommonGoodStore';
import { GetCommonGoodQueryTask } from './queries';

interface Resolver {
  accountStore: AccountStore;
  queries: SerializedSubgraphQueries;
}

export class CommonGoodsStore {
  resolver: Resolver;
  constructor(resolver: Resolver) {
    makeAutoObservable(this);
    this.resolver = resolver;
  }
  get queries() {
    return this.resolver.queries;
  }
  get CommonGoodPage() {
    return this.queries.CommonGoodPage;
  }
  get CommonGoodList() {
    return this.queries.CommonGoodList;
  }

  private createStore = (commonGood: CommonGoodsStoreModel) => {
    const getRefetchTask = () =>
      this.getRefetchTask(commonGood.contractAddress);
    return new CommonGoodStore({
      ...this.resolver,
      get refetchTask() {
        return getRefetchTask();
      },
      commonGood,
    });
  };

  get stores(): CommonGoodStore[] {
    if (this.CommonGoodPage) {
      return [
        this.createStore(createCommonGoodsStoreModel(this.CommonGoodPage)),
      ];
    } else if (this.CommonGoodList) {
      return this.CommonGoodList.map((commonGood) =>
        this.createStore(createCommonGoodsStoreModel(commonGood))
      );
    }
    return [];
  }

  get commonGoodStore() {
    return this.stores.find(
      (s) => s.contractAddress === this.CommonGoodPage?.contractAddress
    );
  }
  getRefetchTask = (contractAddress: string) =>
    new GetCommonGoodQueryTask({
      contractAddress: contractAddress,
    });
}
