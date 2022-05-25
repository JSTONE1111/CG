import { makeAutoObservable } from 'mobx';
import { CommonGoodContract } from '@commongood/contracts';
import { AccountStore } from './AccountStore';
import { CommonGoodStore } from './CommonGoodStore';
import { QueryTask } from './QueryTask';

export class PledgeQueryTask extends QueryTask<
  Awaited<ReturnType<typeof CommonGoodContract.pledge>>,
  Parameters<typeof CommonGoodContract.pledge>[0]
> {
  queryFn = CommonGoodContract.pledge;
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
  onSuccess = async () => {
    this.commonGoodStore.commonGoodTask.refetch();
  };

  pledge = (amount: string) => {
    const accountConnection = this.accountStore.connection;
    const commonGood = this.commonGoodStore.commonGoodTask.data;
    if (commonGood && accountConnection && this.task.isIdle) {
      this.task.fetch({
        contractAddress: commonGood.contractAddress,
        accountConnection,
        token: commonGood.metadata.pledgeToken,
        amount,
      });
    }
  };
}
