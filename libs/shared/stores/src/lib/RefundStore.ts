import { ObservableCommonGood } from '@commongood/shared/models';
import { getAmountFormatter } from '@commongood/shared/utils';
import { WithdrawPledgeQueryTask } from './queries';
import { AccountStore } from './AccountStore';
import { makeAutoObservable } from 'mobx';

export class RefundStore {
  task = new WithdrawPledgeQueryTask();
  commonGood: ObservableCommonGood;
  accountStore: AccountStore;

  constructor(commonGood: ObservableCommonGood, accountStore: AccountStore) {
    makeAutoObservable(this);
    this.commonGood = commonGood;
    this.accountStore = accountStore;
  }
  get canRefund() {
    if (this.commonGood.canWithdraw) return false;
    const accountConnection = this.accountStore.connection;
    if (!accountConnection) return false;
    return this.pledge && this.pledge.amount.gt(0);
  }

  get pledge() {
    return this.accountStore.userStore?.pledges.find(
      (pledge) => pledge.commonGoodId === this.commonGood.contractAddress
    );
  }
  get pledgeAmount() {
    return (
      (this.pledge?.amount &&
        getAmountFormatter(this.commonGood.metadata.pledgeToken)(
          this.pledge.amount
        )) ||
      ''
    );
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
}
