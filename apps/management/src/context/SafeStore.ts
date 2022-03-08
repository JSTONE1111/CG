import { SafeDetailsUpdateTask } from './SafeDetailsUpdateTask';
import { AccountStore } from './AccountStore';
import Safe from '@gnosis.pm/safe-core-sdk';
import { flow, makeAutoObservable, when } from 'mobx';
import { connectExistingSafe, deployNewSafe } from '../api/Safe';
import { SafeTransactionStore } from './SafeTransactionStore';

const LAST_SAFE_ADDRESS_KEY = 'lastSafeAddress';
export class SafeStore {
  connecting = false;
  creating = false;
  reconnected = false;
  connectingError?: unknown;
  private _safe?: Safe;
  error?: unknown;
  accountStore: AccountStore;
  transactions: SafeTransactionStore[] = [];
  private lastSafeAddress = localStorage.getItem(LAST_SAFE_ADDRESS_KEY);

  constructor(provider: { accountStore: AccountStore }) {
    makeAutoObservable(this);
    this.accountStore = provider.accountStore;
    console.log(this);
    when(
      () => this.accountStore.connected,
      this.reconnectAfterConnectionUpdate
    );
    when(() => !this.accountStore.connected && !!this.safe, this.disconnect);
  }
  get working() {
    return this.creating || this.connecting;
  }

  deployNewSafe = flow(function* (
    this: SafeStore,
    owners: string[],
    threshold
  ) {
    const ethersAdapter = this.accountStore.connection?.ethersAdapter;
    if (this.working || !ethersAdapter) return;
    this.creating = true;
    try {
      this.setSafe(yield deployNewSafe(ethersAdapter, owners, threshold));
    } catch (error) {
      this.error = error;
    }
    this.creating = false;
  });

  connectExistingSafe = flow(function* (this: SafeStore, addr?: string) {
    const ethersAdapter = this.accountStore.connection?.ethersAdapter;
    const address = addr || this.lastSafeAddress;
    if (this.working || !ethersAdapter || !address) return;
    this.connecting = true;
    try {
      this.setSafe(yield connectExistingSafe(ethersAdapter, address));
    } catch (error) {
      this.connectingError = error;
      if (this.safe?.getAddress() === address) {
        this.setSafe();
      }
    }
    this.connecting = false;
  });

  private reconnectAfterConnectionUpdate = () => {
    if (this.lastSafeAddress) {
      this.connectExistingSafe(this.lastSafeAddress);
    }
  };

  disconnect = () => {
    this.setSafe();
  };

  private updateLocalStore = () => {
    if (this.lastSafeAddress) {
      localStorage.setItem(LAST_SAFE_ADDRESS_KEY, this.lastSafeAddress);
    } else {
      localStorage.removeItem(LAST_SAFE_ADDRESS_KEY);
    }
  };

  private setSafe(newValue?: Safe) {
    const prevSafeAddress = this.lastSafeAddress;
    if (this._safe !== newValue) {
      this._safe = newValue;
      this.lastSafeAddress = newValue ? newValue.getAddress() : null;
    }
    if (prevSafeAddress !== this.lastSafeAddress) {
      this.updateLocalStore();
    }
    this.reconnected = this.safe?.getAddress() === prevSafeAddress;
  }

  get safe() {
    return this._safe;
  }

  createTransaction = (to: string, value: string, data: string) => {
    const safe = this.safe;
    if (!safe) return;
    const transaction = new SafeTransactionStore(safe, to, value, data);
    this.transactions.push(transaction);
    return transaction;
  };
  get connected() {
    return !!this.safe;
  }
  get updateTask() {
    return (
      this.safe &&
      this.accountStore.connection &&
      new SafeDetailsUpdateTask(this.safe, this.accountStore.connection)
    );
  }
}
