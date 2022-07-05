import { makeAutoObservable } from 'mobx';
import { CommonGoodContractCalls } from '@commongood/contracts';
import { AccountStore } from './AccountStore';
import { CommonGoodStore } from './CommonGoodStore';
import { QueryTask } from './QueryTask';

export class PledgeQueryTask extends QueryTask<
  Awaited<ReturnType<typeof CommonGoodContractCalls.pledge>>,
  Parameters<typeof CommonGoodContractCalls.pledge>[0]
> {
  queryFn = CommonGoodContractCalls.pledge;
}

export class PledgeToCommonGoodStore {
  commonGoodStore: CommonGoodStore;
  accountStore: AccountStore;
  task = new PledgeQueryTask();

  constructor(commonGoodStore: CommonGoodStore, accountStore: AccountStore) {
    makeAutoObservable(this);
    this.commonGoodStore = commonGoodStore;
    this.accountStore = accountStore;
  }

  pledge = (amount: string, comment: string) => {
    if (!this.commonGoodStore.commonGood.isRaising) return;
    const accountConnection = this.accountStore.connection;
    const commonGood = this.commonGoodStore.commonGood;
    if (commonGood && accountConnection && !this.task.isLoading) {
      this.task.fetch({
        contractAddress: commonGood.contractAddress,
        accountConnection,
        token: commonGood.pledgeToken,
        amount,
        comment,
      });
    }
  };

  get userCanPledge() {
    return (
      this.accountStore.connected && this.commonGoodStore.commonGood.isRaising
    );
  }
  reset() {
    this.task.reset();
  }
}
