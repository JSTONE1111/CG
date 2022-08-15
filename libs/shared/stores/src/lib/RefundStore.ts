import { CommonGoodsStoreModel } from '@commongood/shared/models';
import { formatEth } from '@commongood/shared/utils';
import { WithdrawPledgeQueryTask } from './queries';
import { AccountStore } from './AccountStore';
import { makeAutoObservable } from 'mobx';
import { EOAStore } from './EOAStore';

interface Resolver {
  eoaStore: EOAStore;
  commonGood: CommonGoodsStoreModel;
  accountStore: AccountStore;
}
export class RefundStore {
  resolver: Resolver;
  task = new WithdrawPledgeQueryTask();

  constructor(resolver: Resolver) {
    makeAutoObservable(this);
    this.resolver = resolver;
  }

  get canRefund() {
    if (!this.commonGood.canWithdraw) return false;
    return this.pledge && this.pledge.balance.gt(0);
  }

  get pledge() {
    return this.eoaStore.pledges.find(
      (pledge) =>
        pledge.commonGoodId.toLowerCase() ===
        this.commonGood.contractAddress.toLowerCase()
    );
  }

  get pledgeAmount() {
    return formatEth(this.pledge?.balance || '0', {
      precision: 4,
      suffix: 'Ξ ',
    });
  }

  withdraw() {
    const accountConnection = this.accountStore.connection;
    if (accountConnection && this.task.isIdle) {
      this.task.fetch({
        accountConnection,
        contractAddress: this.commonGood.contractAddress,
      });
    }
  }
  get accountStore() {
    return this.resolver.accountStore;
  }
  get commonGood() {
    return this.resolver.commonGood;
  }
  get eoaStore() {
    return this.resolver.eoaStore;
  }
}
