import React from 'react';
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

export const RootStoreProvider: React.FC = ({ children }) => {
  return (
    <RootStoreContext.Provider value={store}>
      {children}
    </RootStoreContext.Provider>
  );
};

export const useCommonGoodsStore = () =>
  React.useContext(RootStoreContext).commonGoodsStore;

export const useAccountStore = () =>
  React.useContext(RootStoreContext).accountStore;

export const Provider = RootStoreProvider;
