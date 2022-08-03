import { createContext, ReactNode, useContext, useMemo } from 'react';
import { RootStore } from '@commongood/interface/data-stores';
import { SubgraphQueries } from '@commongood/shared/subgraph-client';
import { InterfaceEnv } from '@commongood/interface/schemas';

let store: RootStore;
export const RootStoreContext = createContext<RootStore | undefined>(undefined);

export function useRootStore() {
  const context = useContext(RootStoreContext);
  if (context === undefined) {
    throw new Error('useRootStore must be used within RootStoreProvider');
  }

  return context;
}

export function useCurrencyStore() {
  const { currencyStore } = useRootStore();
  if (currencyStore === undefined) {
    throw new Error(
      'currencyStore is called but does not exists in root store'
    );
  }
  return currencyStore;
}

export const useCommonGoodStore = () => {
  const {
    commonGoodsStore: { commonGoodStore },
  } = useRootStore();

  if (!commonGoodStore) {
    throw new Error(
      `useCommonGoodStore must be used within a RootStoreProvider`
    );
  }
  return commonGoodStore;
};

export const useCommonGood = () => useCommonGoodStore().commonGood;

export const RootStoreProvider: React.FC<{
  initialData?: SubgraphQueries;
  children: ReactNode;
  env: InterfaceEnv;
}> = ({ children, initialData, env }) => {
  const store = useMemo(
    () => initializeStore({ env, initialData }),
    [env, initialData]
  );
  console.log('root store creation', {
    initialData,
  });
  return (
    <RootStoreContext.Provider value={store}>
      {children}
    </RootStoreContext.Provider>
  );
};

function initializeStore({
  env,
  initialData,
}: {
  env: InterfaceEnv;
  initialData?: SubgraphQueries;
}) {
  const _store = store ?? new RootStore({ env });

  // If the page has Next.js data fetching methods that use a Mobx store, it will
  // get hydrated here, check `pages/ssg.js` and `pages/ssr.js` for more details
  if (initialData) {
    _store.hydrate(initialData);
  }

  // For SSG and SSR always create a new store
  if (typeof window === 'undefined') return _store;
  // Create the store once in the client
  if (!store) store = _store;

  return _store;
}
