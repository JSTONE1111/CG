import { BigNumber } from 'ethers';
import { makeAutoObservable } from 'mobx';
import { CommonGoodContractCalls } from '@commongood/contracts';
import { AccountStore } from './AccountStore';
import { QueryTask } from './QueryTask';
import { CommonGoodsStoreModel } from '@commongood/shared/models';

export class PledgeToCommonGoodTask extends QueryTask<
  Awaited<ReturnType<typeof CommonGoodContractCalls.pledge>>,
  Parameters<typeof CommonGoodContractCalls.pledge>[0]
> {
  queryFn = CommonGoodContractCalls.pledge;
}

interface Resolver {
  accountStore: AccountStore;
  commonGood: CommonGoodsStoreModel;
}

export class PledgeToCommonGoodStore {
  resolver: Resolver;
  task = new PledgeToCommonGoodTask();
  get status() {
    return 'Loading...';
  }
  constructor(resolver: Resolver) {
    makeAutoObservable(this);
    this.resolver = resolver;
  }

  pledge = ({ amount, comment }: { amount: BigNumber; comment: string }) => {
    if (
      this.commonGood.isFundRaising &&
      this.accountStore.connection &&
      !this.task.isLoading
    ) {
      this.task.fetch({
        contractAddress: this.commonGood.contractAddress,
        accountConnection: this.accountStore.connection,
        amount,
        comment,
      });
    }
  };

  get commonGood() {
    return this.resolver.commonGood;
  }
  get accountStore() {
    return this.resolver.accountStore;
  }

  get userCanPledge() {
    return this.accountStore.connected && this.commonGood.isFundRaising;
  }
  reset() {
    this.task.reset();
  }
}
