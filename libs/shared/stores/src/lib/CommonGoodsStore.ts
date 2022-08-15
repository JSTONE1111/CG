import { makeAutoObservable, observe } from 'mobx';
import { createCommonGoodsStoreModel } from '@commongood/shared/models';
import { AccountStore } from './AccountStore';
import { CommonGoodStore } from './CommonGoodStore';
import { SubgraphStore } from './SubgraphStore';
import { EOAStore } from './EOAStore';

interface Resolver {
  accountStore: AccountStore;
  subgraphStore: SubgraphStore;
  eoaStore: EOAStore;
}

export class CommonGoodsStore {
  private _stores: Record<string, CommonGoodStore>;
  resolver: Resolver;

  constructor(resolver: Resolver) {
    makeAutoObservable(this);
    this.resolver = resolver;
    this._stores = {};
    observe(this.resolver.subgraphStore, () => {
      const CommonGoodPage = this.resolver.subgraphStore.CommonGoodPage;
      if (
        CommonGoodPage &&
        this._stores[CommonGoodPage.commonGoodRecord.contractAddress]
      ) {
        this._stores[
          CommonGoodPage.commonGoodRecord.contractAddress
        ].commonGood.updateWith(
          createCommonGoodsStoreModel(CommonGoodPage.commonGoodRecord)
        );
      }
    });
  }
  get subgraphStore() {
    return this.resolver.subgraphStore;
  }
  get CommonGoodPage() {
    return this.subgraphStore.CommonGoodPage;
  }
  get CommonGoodList() {
    return this.subgraphStore.CommonGoodList;
  }

  private get pageStore() {
    const { CommonGoodPage } = this.subgraphStore;
    if (CommonGoodPage) {
      const { commonGoodRecord } = CommonGoodPage;
      if (this._stores[commonGoodRecord.contractAddress]) {
        return this._stores[commonGoodRecord.contractAddress];
      }
      const commonGoodStore = new CommonGoodStore({
        accountStore: this.accountStore,
        eoaStore: this.eoaStore,
        subgraphStore: this.subgraphStore,
        get commonGood() {
          return createCommonGoodsStoreModel(CommonGoodPage.commonGoodRecord);
        },
      });
      this._stores[commonGoodRecord.contractAddress] = commonGoodStore;
      return commonGoodStore;
    }
    return;
  }

  private get listStore() {
    return (
      this.CommonGoodList?.map((commonGood) => {
        return new CommonGoodStore({
          accountStore: this.accountStore,
          eoaStore: this.eoaStore,
          subgraphStore: this.subgraphStore,
          get commonGood() {
            return createCommonGoodsStoreModel(commonGood);
          },
        });
      }) || []
    );
  }

  get stores(): CommonGoodStore[] {
    if (this.pageStore) {
      return [this.pageStore];
    } else if (this.CommonGoodList) {
      return this.listStore;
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
  get accountStore() {
    return this.resolver.accountStore;
  }
  get eoaStore() {
    return this.resolver.eoaStore;
  }
}
