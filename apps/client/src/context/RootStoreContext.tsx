import React from 'react';
import { RootStore } from './RootStore';

export const rootStore = new RootStore();

const RootStoreContext = React.createContext<RootStore>(rootStore);

declare global {
  interface Window {
    rootStore?: RootStore;
  }
}

// inject to window
if (process.env.NODE_ENV === 'development') {
  window['rootStore'] = rootStore;
}

export const RootStoreProvider: React.FC = ({ children }) => {
  return (
    <RootStoreContext.Provider value={rootStore}>
      {children}
    </RootStoreContext.Provider>
  );
};

export const useDialogStore = () =>
  React.useContext(RootStoreContext).dialogStore;

export const Provider = RootStoreProvider;
