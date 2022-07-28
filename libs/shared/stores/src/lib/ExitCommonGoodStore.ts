import { makeAutoObservable } from 'mobx';
import { CommonGoodContractCalls } from '@commongood/contracts';
import { AccountStore } from './AccountStore';
import { QueryTask } from './QueryTask';
import { EOAStore } from './EOAStore';
import { CommonGoodsStoreModel } from '@commongood/shared/models';

export class ExitQueryTask extends QueryTask<
  Awaited<ReturnType<typeof CommonGoodContractCalls.withdrawPledge>>,
  Parameters<typeof CommonGoodContractCalls.withdrawPledge>[0]
> {
  queryFn = CommonGoodContractCalls.withdrawPledge;
}

interface Resolver {
  commonGood: CommonGoodsStoreModel;
  accountStore: AccountStore;
  userPledge?: EOAStore['pledges'][number];
}

export class ExitCommonGoodStore {
  resolver: Resolver;
  task = new ExitQueryTask();

  get status() {
    return 'Loading...';
  }
  constructor(resolver: Resolver) {
    makeAutoObservable(this);
    this.resolver = resolver;
  }

  exit = () => {
    if (!this.commonGood.isFundRaising) return;
    const accountConnection = this.accountStore.connection;
    const commonGood = this.commonGood;
    if (commonGood && accountConnection && !this.task.isLoading) {
      this.task.fetch({
        contractAddress: commonGood.contractAddress,
        accountConnection,
      });
    }
  };

  get commonGood() {
    return this.resolver.commonGood;
  }

  get userCanExit() {
    return (
      this.accountStore.connected &&
      this.commonGood.failed &&
      this.userPledge?.balance.gt('0')
    );
  }

  get balance() {
    return this.userPledge?.balance;
  }
  reset() {
    this.task.reset();
  }

  get userPledge() {
    return this.resolver.userPledge;
  }
  get accountStore() {
    return this.resolver.accountStore;
  }
}
