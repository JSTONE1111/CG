import { flow, makeAutoObservable, toJS, reaction } from 'mobx';
import {
  AccountConnection,
  isUserRejectedRequestError,
  TNetworkInfo,
} from '@commongood/shared/web3';
import { parseChainIdInt } from '@commongood/shared/web3';
import { DisconnectError, MetamaskEthereum } from '@commongood/shared/web3';
import { EOAStore } from './EOAStore';

export enum AccountConnectionWarning {
  notOnSameChainId = 'notOnSameChainId',
}

interface ConnectEvent {
  type: 'connect';
  payload: [connection: { chainId: string }];
}
interface AccountChangedEvent {
  type: 'accountsChanged';
  payload: [accounts: [string] | []];
}
interface AccountDisconnectedEvent {
  type: 'disconnect';
  payload: [error: DisconnectError];
}
interface ChainChangedEvent {
  type: 'chainChanged';
  payload: [chainId: string | number];
}

interface MessageEvent {
  type: 'message';
  payload: [message: { type: string; data: unknown }];
}

type Event =
  | AccountChangedEvent
  | ConnectEvent
  | ChainChangedEvent
  | AccountDisconnectedEvent
  | MessageEvent;

export type CreateConnectionParams = {
  onProviderCreated?: (provider: MetamaskEthereum) => Promise<void>;
};

export interface AccountConnectionAdapter {
  connectEager?: boolean;
  connect: (
    params: CreateConnectionParams
  ) => Promise<AccountConnection | null>;
  onDisconnected: () => void;
  requestChangeNetwork?: () => void;
  supportedChainId: number;
  supportedChain: TNetworkInfo;
}
export class AccountStore {
  private _connection?: AccountConnection;
  requestingAccess = false;
  error?: unknown;
  initial = true;
  events: Event[] = [];
  connectionAdapter: AccountConnectionAdapter;
  eoaStore = new EOAStore(this);

  disconnect = () => {
    this._connection = undefined;
  };

  connect = () => this._connect();

  requestChangeNetwork = () => {
    if (this.connectionAdapter.requestChangeNetwork) {
      this.connectionAdapter.requestChangeNetwork();
    }
  };

  maybeNotify = () => {
    console.log(
      `AccountStore Handling '${this.lastEvent?.type || 'unknown'}' event`,
      this.state
    );
  };

  handleConnect = (connection: { chainId: string }) => {
    this.events.push({
      type: 'connect',
      payload: [connection],
    });
    this.maybeNotify();
    this.connect();
  };

  handleAccountsChanged = (accounts: [string] | []) => {
    this.events.push({
      type: 'accountsChanged',
      payload: [accounts],
    });
    if (accounts.length === 0) {
      this.connectionAdapter.onDisconnected();
    }

    this.maybeNotify();
    this.connect();
  };

  handleChainChanged = (chainId: string | number) => {
    this.events.push({
      type: 'chainChanged',
      payload: [chainId],
    });
    this.maybeNotify();
    this.connect();
  };

  handleAccountDisconnected = (error: DisconnectError) => {
    console.log('handleAccountDisconnected', error);
    this.events.push({
      type: 'disconnect',
      payload: [error],
    });
    this.maybeNotify();
    this.connect();
  };

  private _connect = flow(function* (this: AccountStore) {
    console.log('connect', this.notOnNetwork ? 'notOnNetwork' : 'on network');
    if (this.notOnNetwork) {
      this.disconnect();
      this.initial = false;
      return;
    }
    // TODO: maybe use cancellable task?
    if (this.requestingAccess) return;

    if (this.connected) {
      this.disconnect();
    }
    this.requestingAccess = true;
    this.error = undefined;
    try {
      this._connection = yield this.connectionAdapter.connect({
        onProviderCreated: async (provider) => {
          if (this._unsubscribeProvider) {
            this._unsubscribeProvider();
          }
          this._unsubscribeProvider = this.subscribeToProvider(provider);
          try {
            const chainId = await provider.request<string>({
              method: 'eth_chainId',
            });
            if (typeof chainId === 'string') {
              this.handleChainChanged(chainId);
            }
          } catch (err) {
            console.error('Error getting current chain', err);
          }
        },
      });
    } catch (error) {
      this.error = error;
      this._connection = undefined;
    }
    this.requestingAccess = false;
    this.initial = false;
  });

  private _unsubscribeProvider?: () => void;
  private _unsubscribeAddressUpdates?: () => void;

  dispose() {
    if (this._unsubscribeProvider) {
      this._unsubscribeProvider();
    }
    if (this._unsubscribeAddressUpdates) {
      this._unsubscribeAddressUpdates();
    }
  }

  private subscribeToProvider(provider: MetamaskEthereum) {
    provider.on('connect', this.handleConnect);
    provider.on('accountsChanged', this.handleAccountsChanged);
    provider.on('chainChanged', this.handleChainChanged);
    provider.on('disconnect', this.handleAccountDisconnected);

    return () => {
      if (provider && provider.removeListener) {
        provider.removeListener('connect', this.handleConnect);
        provider.removeListener('chainChanged', this.handleChainChanged);
        provider.removeListener('accountsChanged', this.handleAccountsChanged);
        provider.removeListener('disconnect', this.handleAccountDisconnected);
      }
    };
  }

  constructor(connectionAdapter: AccountConnectionAdapter) {
    makeAutoObservable(this);
    this.connectionAdapter = connectionAdapter;
    if (this.connectionAdapter.connectEager) {
      this.connect();
    }
    this._unsubscribeAddressUpdates = reaction(
      () => this.address,
      (current, previous) => {
        if (current && current !== previous) {
          this.eoaStore.fetch();
        }
      }
    );
  }

  async signMessage(
    message: string
  ): Promise<
    | { success: true; data: { message: string; signature: string } }
    | { success: false; error: { message: string } }
  > {
    try {
      if (!this.connection) {
        return { success: false, error: { message: 'Invalid input' } };
      }
      if (this.notOnNetwork) {
        throw new Error('Unsupported chain');
      }
      const { signer } = this.connection;
      const signature = await signer.signMessage(message);
      return { success: true, data: { message, signature } };
    } catch (err) {
      console.log('error', err);
      return { success: false, error: { message: `${err}` } };
    }
  }

  get connection() {
    return !this.notOnNetwork ? this._connection : undefined;
  }
  get address() {
    return this.connection?.account;
  }

  get connected() {
    return !this.requestingAccess && !!this.connection;
  }

  get currentChainId() {
    const lastChainEvent = this.lastChainEvent;
    if (lastChainEvent) {
      if (lastChainEvent.type === 'chainChanged') {
        return parseChainIdInt(`${lastChainEvent.payload[0]}`);
      } else if (lastChainEvent.type === 'connect') {
        return parseChainIdInt(lastChainEvent.payload[0].chainId);
      }
    }
    return undefined;
  }

  get optedIn() {
    return (
      this.lastEvent?.type === 'accountsChanged' ||
      this.lastEvent?.type === 'connect' ||
      this.lastEvent?.type === 'chainChanged'
    );
  }

  get disconnected() {
    const lastAccountEvent = this.lastAccountEvent;
    switch (lastAccountEvent?.type) {
      case 'disconnect': {
        return true;
      }
      case 'accountsChanged': {
        return lastAccountEvent.payload[0].length === 0;
      }
      default:
        return true;
    }
  }

  get disconnectError() {
    return this.lastEvent?.type === 'disconnect'
      ? this.lastEvent?.payload[0]
      : undefined;
  }

  get lastAccountEvent() {
    return this.events
      .slice()
      .reverse()
      .find(
        (e) =>
          e.type === 'disconnect' ||
          e.type === 'accountsChanged' ||
          e.type === 'connect'
      ) as
      | AccountChangedEvent
      | AccountDisconnectedEvent
      | ConnectEvent
      | undefined;
  }

  get lastChainEvent() {
    return this.events
      .slice()
      .reverse()
      .find((e) => e.type === 'chainChanged' || e.type === 'connect');
  }

  get lastEvent() {
    return this.events.length > 0
      ? this.events[this.events.length - 1]
      : undefined;
  }

  get notOnNetwork() {
    return Boolean(
      this.currentChainId &&
        this.currentChainId !== this.connectionAdapter.supportedChainId
    );
  }

  get supportedNetwork() {
    return this.connectionAdapter.supportedChain;
  }

  get state() {
    return {
      connection: this.connection,
      connecting: this.requestingAccess,
      events: toJS(this.events),
      lastEvent: toJS(this.lastEvent),
      lastChainEvent: toJS(this.lastChainEvent),
      disconnectError: this.disconnectError,
      disconnected: this.disconnected,
      currentChainId: this.currentChainId,
      connected: this.connected,
      notOnNetwork: this.notOnNetwork,
    };
  }

  get userRejectedRequest() {
    return isUserRejectedRequestError(this.error);
  }
}
