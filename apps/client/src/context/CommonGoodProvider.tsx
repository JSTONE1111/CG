import * as React from 'react';
import { CommonGoodStore } from '@commongood/shared/stores';

export const CommonGoodStoreContext =
  React.createContext<CommonGoodStore | null>(null);

export const CommonGoodStoreProvider: React.FC<{ store: CommonGoodStore }> = ({
  children,
  store,
}) => {
  return (
    <CommonGoodStoreContext.Provider value={store}>
      {children}
    </CommonGoodStoreContext.Provider>
  );
};

export const useCommonGoodStore = () => {
  const store = React.useContext(CommonGoodStoreContext);
  if (!store) {
    throw new Error(
      'useCommonGoodStore must be used within a CommonGoodStoreProvider'
    );
  }
  return store;
};

export const useCommonGood = () => {
  const store = useCommonGoodStore();
  if (!store.commonGoodTask.data) {
    throw new Error(
      'useCommonGood must be used once the commonGoodTask is fulfilled'
    );
  }
  return store.commonGoodTask.data;
};
