import { formatEth } from '@commongood/shared/utils';
import { WithdrawPledgeQueryTask } from './queries';
import { AccountStore } from './AccountStore';
import { CommonGoodStore } from './CommonGoodStore';
import { makeAutoObservable } from 'mobx';

export class RefundStore {
  task = new WithdrawPledgeQueryTask();
  commonGoodStore: CommonGoodStore;
  accountStore: AccountStore;

  constructor(commonGoodStore: CommonGoodStore, accountStore: AccountStore) {
    makeAutoObservable(this);
    this.commonGoodStore = commonGoodStore;
    this.accountStore = accountStore;
  }

  get canRefund() {
    if (!this.commonGoodStore.commonGood.canWithdraw) return false;
    const accountConnection = this.accountStore.connection;
    if (!accountConnection) return false;
    return this.pledge && this.pledge.balance.gt(0);
  }

  get pledge() {
    return this.accountStore.eoaStore.pledges.find(
      (pledge) =>
        pledge.commonGoodId.toLowerCase() ===
        this.commonGoodStore.commonGood.contractAddress.toLowerCase()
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
        contractAddress: this.commonGoodStore.commonGood.contractAddress,
      });
    }
  }
}
