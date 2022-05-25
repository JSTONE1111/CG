import { flow, makeAutoObservable, toJS } from 'mobx';
import { Chain } from './Chain';
import {
  AccountConnection,
  connect,
  isUserRejectedRequestError,
} from '@commongood/shared/web3';
import { DisconnectError } from './metamask';
import { UserStore } from './UserStore';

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

export class AccountStore {
  connection?: AccountConnection;
  requestingAccess = false;
  error?: unknown;
  initial = true;
  events: Event[] = [];

  disconnect = () => {
    this.connection = undefined;
  };

  connect = () => this._connect();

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
    this.maybeNotify();
    this.connect();
  };

  handleChainChanged = (metamaskChainId: string | number) => {
    this.events.push({
      type: 'chainChanged',
      payload: [metamaskChainId],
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
    if (this.notOnNetwork || !this.optedIn) {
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
      this.connection = yield connect();
    } catch (error) {
      this.error = error;
      this.connection = undefined;
    }
    this.requestingAccess = false;
    this.initial = false;
  });

  private env: { chain: Chain };

  constructor(env: { chain: Chain }) {
    makeAutoObservable(this);
    this.env = env;
    window.ethereum?.on('connect', this.handleConnect);
    window.ethereum?.on('accountsChanged', this.handleAccountsChanged);
    window.ethereum?.on('chainChanged', this.handleChainChanged);
    window.ethereum?.on('disconnect', this.handleAccountDisconnected);
  }

  dispose() {
    return () => {
      if (window.ethereum?.removeListener) {
        window.ethereum.removeListener('connect', this.handleConnect);
        window.ethereum.removeListener('chainChanged', this.handleChainChanged);
        window.ethereum.removeListener(
          'accountsChanged',
          this.handleAccountsChanged
        );
        window.ethereum.removeListener(
          'disconnect',
          this.handleAccountDisconnected
        );
      }
    };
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

  get address() {
    return this.connection?.account;
  }

  get connected() {
    return !this.requestingAccess && !!this.connection;
  }

  get currentChain() {
    const lastChainEvent = this.lastChainEvent;
    if (lastChainEvent) {
      if (lastChainEvent.type === 'chainChanged') {
        return new Chain(lastChainEvent.payload[0]);
      } else if (lastChainEvent.type === 'connect') {
        return new Chain(lastChainEvent.payload[0].chainId);
      }
    }
    return undefined;
  }

  get optedIn() {
    return (
      (this.lastAccountEvent?.type === 'accountsChanged' &&
        this.lastAccountEvent.payload[0].length > 0) ||
      (this.lastEvent?.type === 'connect' &&
        this.lastEvent.payload[0].chainId === this.supportedChain.chainId)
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
      this.currentChain?.chainId &&
        this.currentChain.chainId !== this.supportedChain.chainId
    );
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
      currentChainId: this.currentChain?.chainId,
      connected: this.connected,
      notOnNetwork: this.notOnNetwork,
      supportedChain: this.supportedChain,
    };
  }

  get supportedChain() {
    return this.env.chain;
  }

  get userRejectedRequest() {
    return isUserRejectedRequestError(this.error);
  }

  get userStore() {
    return this.connection && new UserStore(this);
  }
}
