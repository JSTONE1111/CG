import React from 'react';
import { useState, useCallback, createContext, useContext } from 'react';
import { useWeb3Context } from './Web3Context';
import { getWeb3, onAccountChange } from '../api/Web3';

interface AccountStore {
  connected: boolean;
  connect(): void;
  connecting: boolean;
  account?: string;
}

const AccountContext = createContext<AccountStore>({
  connected: false,
  connect() {
    return;
  },
  connecting: false,
});

export const AccountProvider: React.FC = ({ children }) => {
  const web3Context = useWeb3Context();
  const signer = web3Context.state.signer;
  const account = web3Context.state.account;
  const updateAccount = web3Context.updateAccount;

  const [connecting, setConnecting] = useState(false);
  const connect = useCallback(() => {
    const connect = async () => {
      const data = await getWeb3();
      if (data) {
        updateAccount(data);
        onAccountChange(signer, updateAccount);
      }
    };
    if (!connecting) {
      setConnecting(true);
      connect();
      setConnecting(false);
    }
  }, [connecting, signer, updateAccount]);

  return (
    <AccountContext.Provider
      value={{
        connected: !!account,
        connect,
        connecting,
        account,
      }}
    >
      {children}
    </AccountContext.Provider>
  );
};

export const useAccount = () => useContext(AccountContext);
