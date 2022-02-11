import { getCommonGood } from '../api/CommonGood';
import React from 'react';
import { flow, makeAutoObservable } from 'mobx';
import { CGGetResponse } from '../api/types';
import {
  CommonGoodProcess,
  useCommonGoodProcessesQuery,
} from '../generated/subgraph';
import { withCGSubgraphProvider } from './subgraph-hoc';

export class CommonGood {
  subgraph: CommonGoodProcess;
  data?: CGGetResponse;
  refreshing = false;
  error?: unknown;

  constructor(subgraph: CommonGoodProcess) {
    makeAutoObservable(this);
    this.subgraph = subgraph;
    this.refresh();
  }
  refresh = flow(function* (this: CommonGood) {
    if (!this.refreshing) {
      this.refreshing = true;
      try {
        this.data = yield getCommonGood(this.subgraph.contractAddress);
      } catch (error) {
        this.error = error;
      }
      this.refreshing = false;
    }
  });
  updateFromSubgraph = (subgraph: CommonGoodProcess) => {
    this.subgraph = subgraph;
  };
  get prettyStatus() {
    return {
      refreshing: this.refreshing,
      data: this.data,
      subgraph: this.subgraph,
    };
  }
}

export class CommonGoodsStore {
  commonGoods: CommonGood[] = [];
  loading = false;
  error?: unknown;
  constructor() {
    makeAutoObservable(this);
  }
  updateFromSubgraph = (subscription: {
    subgraphCommonGoods: CommonGoodProcess[];
    error: unknown;
    loading: boolean;
  }) => {
    this.loading = subscription.loading;
    this.error = subscription.error;
    subscription.subgraphCommonGoods.forEach((subgraphCG) => {
      const found = this.commonGoods.find(
        (cg) => cg.subgraph.contractAddress === subgraphCG.contractAddress
      );
      if (found) {
        found.updateFromSubgraph(subgraphCG);
      } else {
        this.commonGoods.push(new CommonGood(subgraphCG));
      }
    });
  };
  getCommonGood = (id?: string) =>
    (id && this.commonGoods.find((cg) => cg.subgraph.id === id)) || undefined;
}

const store = new CommonGoodsStore();
const CommonGoodStoreContext = React.createContext<CommonGoodsStore>(store);

export const CommonGoodsStoreProvider: React.FC = withCGSubgraphProvider(
  ({ children }) => {
    const { data, loading, error } = useCommonGoodProcessesQuery();
    React.useEffect(() => {
      store.loading = true;
    }, []);
    React.useEffect(() => {
      store.updateFromSubgraph({
        subgraphCommonGoods:
          (data?.commonGoodProcesses as CommonGoodProcess[]) || [],
        error,
        loading,
      });
    }, [data, loading, error]);

    return (
      <CommonGoodStoreContext.Provider value={store}>
        {children}
      </CommonGoodStoreContext.Provider>
    );
  }
);

declare global {
  interface Window {
    commonGoodStore?: CommonGoodsStore;
  }
}

if (process.env.NODE_ENV === 'development') {
  window['commonGoodStore'] = store;
}

export const useCommonGoodStore = () =>
  React.useContext(CommonGoodStoreContext);

export const useCommonGood = (id?: string) =>
  useCommonGoodStore().getCommonGood(id);
