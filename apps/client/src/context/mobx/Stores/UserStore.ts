import { BigNumber } from 'ethers';
import { lazyObservable } from 'mobx-utils';
import { getPledgesForAddress } from '../../../api/subgraph';
import { AccountStore } from './AccountStore';

export class UserStore {
  accountStore: AccountStore;
  constructor(accountStore: AccountStore) {
    this.accountStore = accountStore;
  }

  get pledges() {
    return lazyObservable<
      {
        commonGoodId: string;
        amount: BigNumber;
        withdrawals: number;
      }[]
    >((sink) => {
      const account = this.accountStore.connection?.account;
      if (account) {
        getPledgesForAddress(account).then((pledges) =>
          sink(
            pledges.map((pledge) => ({
              commonGoodId: pledge.commonGood.id,
              amount: BigNumber.from(pledge.amount),
              withdrawals: pledge.withdrawCount,
            }))
          )
        );
      }
    }, []);
  }
}
