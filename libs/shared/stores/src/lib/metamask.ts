export interface DisconnectError {
  message: string;
  code: number;
  data?: unknown;
}

type EthEvent =
  | {
      event: 'accountsChanged';
      callback: (accounts: [string]) => void;
    }
  | {
      event: 'connect';
      callback: (connection: { chainId: string }) => void;
    }
  | {
      event: 'chainChanged';
      callback: (chainId: string | number) => void;
    }
  | {
      event: 'disconnect';
      callback: (error: DisconnectError) => void;
    }
  | {
      event: 'message';
      callback: (message: { type: string; data: unknown }) => void;
    };

export interface MetamaskEthereum {
  on: <T extends EthEvent>(event: T['event'], callback: T['callback']) => void;
  removeListener?: <T extends EthEvent>(
    event: T['event'],
    callback: T['callback']
  ) => void;
}

declare global {
  interface Window {
    ethereum?: MetamaskEthereum;
  }
}
