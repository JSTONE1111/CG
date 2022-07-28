import { AccountStore } from '@commongood/shared/stores';
import { formatAddressShort } from '@commongood/shared/utils';
import { makeAutoObservable } from 'mobx';

interface Resolver {
  accountStore: AccountStore;
}

export class FormatterStore {
  resolver: Resolver;
  constructor(resolver: Resolver) {
    makeAutoObservable(this);
    this.resolver = resolver;
  }
  isYou = (address: string) =>
    this.account && address.toLowerCase() === this.account;

  formatAddressShort = (address: string) =>
    this.isYou(address) ? 'You' : formatAddressShort(address);

  accusative = (address: string) => (this.isYou(address) ? 'Yours' : 'Theirs');

  get account() {
    return this.resolver.accountStore.connection?.account.toLowerCase();
  }
}
