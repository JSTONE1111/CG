import { flow, makeAutoObservable, toJS } from 'mobx';
import { Chain, log } from '../../../utils';
import {
  AccountConnection,
  connect,
  isUserRejectedRequestError,
} from '../../../types';
import { DisconnectError } from '../../../types/metamask';
import { env } from '../../../env';
import { UserStore } from './UserStore';

export enum AccountConnectionWarning {
  notOnSameChainId = 'notOnSameChainId',
}

type Event =
  | {
      type: 'accountsChanged';
      payload: [accounts: [string]];
    }
  | {
      type: 'connect';
      payload: [connection: { chainId: string }];
    }
  | {
      type: 'chainChanged';
      payload: [chainId: string | number];
    }
  | {
      type: 'disconnect';
      payload: [error: DisconnectError];
    }
  | {
      type: 'message';
      payload: [message: { type: string; data: unknown }];
    };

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
    log(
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

  handleAccountsChanged = (accounts: [string]) => {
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
    this.events.push({
      type: 'disconnect',
      payload: [error],
    });
    this.maybeNotify();
    this.connect();
  };

  private _connect = flow(function* (this: AccountStore) {
    if (this.notOnNetwork || this.disconnected) {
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

  constructor() {
    makeAutoObservable(this);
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

  get disconnected() {
    return this.lastEvent?.type === 'disconnect';
  }

  get disconnectError() {
    return this.lastEvent?.type === 'disconnect'
      ? this.lastEvent?.payload[0]
      : undefined;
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

  get notOnNetworkWarning() {
    return this.notOnNetwork && `Please Connect to ${this.supportedChain}`;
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
      notOnNetworkWarning: this.notOnNetworkWarning,
      supportedChain: this.supportedChain,
    };
  }

  get supportedChain() {
    return env.chain;
  }

  get userRejectedRequest() {
    return isUserRejectedRequestError(this.error);
  }

  get userStore() {
    return this.connection && new UserStore(this);
  }
}
