import * as React from 'react';
import { RootStore } from '../RootStore';

export const rootStore = new RootStore();

export const RootStoreContext = React.createContext(rootStore);

export const RootStoreProvider: React.FC = ({ children }) => {
  return (
    <RootStoreContext.Provider value={rootStore}>
      {children}
    </RootStoreContext.Provider>
  );
};

export const useRootStore = () => React.useContext(RootStoreContext);

export const useAccountStore = () => useRootStore().accountStore;

export const useDialogStore = () => useRootStore().dialogStore;

declare global {
  interface Window {
    rootStore?: RootStore;
  }
}

// inject to window
if (process.env.NODE_ENV === 'development') {
  window['rootStore'] = rootStore;
}
