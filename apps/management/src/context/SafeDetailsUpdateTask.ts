import { AccountConnection } from './AccountConnection';
import Safe from '@gnosis.pm/safe-core-sdk';
import { flow, makeAutoObservable } from 'mobx';
import { getSafeDetails } from '../api/Safe';

interface SafeDetails {
  address: string;
  owners: string[];
  threshold: number;
  balanceEtherFormatted: string;
}

export class SafeDetailsUpdateTask {
  data?: SafeDetails;
  loading = false;
  error?: unknown;
  safe: Safe;
  accountConnection: AccountConnection;
  constructor(safe: Safe, accountConnection: AccountConnection) {
    makeAutoObservable(this);
    this.safe = safe;
    this.accountConnection = accountConnection;
    this.refresh();
  }
  refresh = flow(function* (this: SafeDetailsUpdateTask) {
    if (this.loading) return;
    this.loading = true;
    try {
      this.data = yield getSafeDetails(this.safe);
    } catch (error) {
      this.error = error;
    }
    this.loading = false;
  });
}
