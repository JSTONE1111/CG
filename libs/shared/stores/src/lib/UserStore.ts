import { AccountStore } from './AccountStore';
import { GetPledgesForAddressTask } from './queries';
import { IReactionDisposer, reaction } from 'mobx';
import { BigNumber } from 'ethers';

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

  get pledges() {
    return (this.pledgesTask.data || []).map((pledge) => ({
      commonGoodId: pledge.commonGood.id,
      balance: BigNumber.from(pledge.balance),
    }));
  }

  dispose() {
    return this.respondToAccountStoreChangesDisposer();
  }
}
