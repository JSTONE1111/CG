import { SafeTransaction } from '@gnosis.pm/safe-core-sdk-types';
import Safe from '@gnosis.pm/safe-core-sdk';
import { flow, makeAutoObservable } from 'mobx';
import { executeTransaction } from '../api/Safe';
import { ContractReceipt, utils } from 'ethers';
import { log } from '../utils';

const getOwnersWhoApprovedTx = async (
  safe: Safe,
  transaction: SafeTransaction
) => {
  const txHash = await safe.getTransactionHash(transaction);
  return await safe.getOwnersWhoApprovedTx(txHash);
};

class OwnersWhoApprovedTxTask {
  safe: Safe;
  transaction: SafeTransaction;
  results?: string[];
  running = false;
  error?: unknown;

  get done() {
    return this.results && this.error;
  }

  constructor(safe: Safe, transaction: SafeTransaction) {
    makeAutoObservable(this);
    this.safe = safe;
    this.transaction = transaction;
  }

  get = flow(function* (this: OwnersWhoApprovedTxTask) {
    if (this.running || this.done) return;
    this.running = true;
    try {
      this.results = yield getOwnersWhoApprovedTx(this.safe, this.transaction);
    } catch (error) {
      this.error = error;
    }
    this.running = false;
  });
}

export class SafeTransactionStore {
  initialized = false;
  creating = false;
  executing = false;
  signing = false;
  transaction?: SafeTransaction;
  receipt?: ContractReceipt;
  creationError?: unknown;
  executionError?: unknown;
  private _ownersWhoApprovedTxTask?: OwnersWhoApprovedTxTask;
  safe: Safe;
  to: string;
  value: string;
  data: string;

  get created() {
    return !!this.transaction;
  }
  get failedCreating() {
    return !!this.creationError;
  }
  get executed() {
    return !!this.receipt;
  }
  get failedExecuting() {
    return !!this.executionError;
  }

  constructor(safe: Safe, to: string, value: string, data: string) {
    makeAutoObservable(this);
    this.safe = safe;
    this.to = to;
    this.value = value;
    this.data = data;
    this.initialized = true;
  }

  create = flow(function* (this: SafeTransactionStore) {
    if (!this.created && this.creating) {
      this.creating = true;
      try {
        this.transaction = yield this.safe.createTransaction({
          to: this.to,
          value: utils.parseEther(this.value).toString(),
          data: this.data,
        });
      } catch (error) {
        this.creationError = error;
      }
      this.creating = false;
    }
  });

  execute = flow(function* (this: SafeTransactionStore) {
    if (this.transaction && !this.executing) {
      this.executing = true;
      try {
        this.receipt = yield executeTransaction(this.safe, this.transaction);
      } catch (error) {
        this.executionError = error;
      }
      this.executing = false;
    }
  });

  get ownersWhoApprovedTxStore() {
    if (this._ownersWhoApprovedTxTask) {
      return this._ownersWhoApprovedTxTask;
    } else if (this.transaction) {
      this._ownersWhoApprovedTxTask = new OwnersWhoApprovedTxTask(
        this.safe,
        this.transaction
      );
      return this._ownersWhoApprovedTxTask;
    }
    return;
  }

  approveTransaction = flow(function* (this: SafeTransactionStore) {
    if (this.transaction && !this.signing) {
      this.signing = true;
      try {
        yield this.safe.signTransaction(this.transaction);
      } catch (error) {
        log('approveTransaction failed', error);
      }
      this.signing = false;
    }
  });

  get approvedOwners() {
    return (
      this.ownersWhoApprovedTxStore?.results?.map((val) => val.toLowerCase()) ||
      null
    );
  }
}
