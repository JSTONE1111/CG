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

export interface RequestArguments {
  /** The RPC method to request. */
  method: string;

  /** The params of the RPC method, if any. */
  params?: unknown[] | Record<string, unknown>;
}

export interface MetamaskEthereum {
  on: <T extends EthEvent>(event: T['event'], callback: T['callback']) => void;
  removeListener?: <T extends EthEvent>(
    event: T['event'],
    callback: T['callback']
  ) => void;
  request<T>(args: RequestArguments): Promise<Partial<T> | null | undefined>;
}
declare global {
  interface Window {
    // @ts-ignore
    ethereum?: MetamaskEthereum;
  }
}
