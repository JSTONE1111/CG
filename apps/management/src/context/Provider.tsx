import React from 'react';
import { withCGSubgraphProvider } from './subgraph-hoc';
import {
  CommonGoodProcess,
  useCommonGoodProcessesQuery,
} from '../generated/subgraph';
import { RootStore } from './RootStore';

const store = new RootStore();

const RootStoreContext = React.createContext<RootStore>(store);

declare global {
  interface Window {
    rootStore?: RootStore;
  }
}

// inject to window
if (process.env.NODE_ENV === 'development') {
  window['rootStore'] = store;
}

export const RootStoreProvider: React.FC = withCGSubgraphProvider(
  ({ children }) => {
    const { data, loading, error } = useCommonGoodProcessesQuery();
    React.useEffect(() => {
      store.commonGoodsStore.setLoading(true);
    }, []);
    React.useEffect(() => {
      store.commonGoodsStore.updateFromSubgraph({
        subgraphCommonGoods:
          (data?.commonGoodProcesses as CommonGoodProcess[]) || [],
        error,
        loading,
      });
    }, [data, loading, error]);

    return (
      <RootStoreContext.Provider value={store}>
        {children}
      </RootStoreContext.Provider>
    );
  }
);

export const useCommonGoodsStore = () =>
  React.useContext(RootStoreContext).commonGoodsStore;

export const useCommonGood = (id?: string) =>
  useCommonGoodsStore().getCommonGood(id);

export const useAccountStore = () =>
  React.useContext(RootStoreContext).accountStore;

export const useSafeStore = () => React.useContext(RootStoreContext).safeStore;

export const Provider = RootStoreProvider;
