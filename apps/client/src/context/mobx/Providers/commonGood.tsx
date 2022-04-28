import * as React from 'react';
import { CommonGoodStore } from '../Stores';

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

export const useCommonGoodStore = () =>
  React.useContext(CommonGoodStoreContext);

export const useCommonGood = () => {
  const store = useCommonGoodStore();
  if (!store) {
    throw new Error(
      'useCommonGoodStore must be used within a CommonGoodStoreProvider'
    );
  } else if (!store.commonGoodTask.data) {
    throw new Error(
      'useCommonGood must be used once the commonGoodTask is fulfilled'
    );
  }

  return store.commonGoodTask.data;
};
