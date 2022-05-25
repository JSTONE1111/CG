import { BigNumber } from 'ethers';
import { AccountStore } from './AccountStore';
import { GetPledgesForAddressTask } from './queries';
import { IReactionDisposer, reaction } from 'mobx';

export class UserStore {
  accountStore: AccountStore;
  private pledgesTask = new GetPledgesForAddressTask();
  private respondToAccountStoreChangesDisposer: IReactionDisposer;

  constructor(accountStore: AccountStore) {
    this.accountStore = accountStore;
    this.respondToAccountStoreChangesDisposer = reaction(
      () => this.accountStore.address,
      (value, previousValue) => {
        if (value && value !== previousValue) {
          if (!this.pledgesTask.isIdle) {
            this.pledgesTask = new GetPledgesForAddressTask();
          }
          this.pledgesTask.fetch(value);
        }
      }
    );
  }

  get pledges(): {
    commonGoodId: string;
    amount: BigNumber;
    withdrawCount: number;
  }[] {
    if (this.pledgesTask.data) {
      return this.pledgesTask.data.map((pledge) => ({
        commonGoodId: pledge.commonGood.id,
        amount: BigNumber.from(pledge.amount),
        withdrawCount: pledge.withdrawCount,
      }));
    }
    return [];
  }

  dispose() {
    return this.respondToAccountStoreChangesDisposer();
  }
}
