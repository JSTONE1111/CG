import { SubgraphStore } from './SubgraphStore';
import { makeAutoObservable } from 'mobx';
import { BigNumber } from 'ethers';

interface Resolver {
  address?: string;
  subgraphStore: SubgraphStore;
}
export class EOAStore {
  resolver: Resolver;
  get task() {
    return this.resolver.subgraphStore.eoaTask;
  }

  constructor(resolver: Resolver) {
    makeAutoObservable(this);
    this.resolver = resolver;
  }

  fetch() {
    this.task?.refetch();
  }

  get pledges() {
    return (
      this.resolver.subgraphStore.getEoaRecord?.eoaRecord.pledges || []
    ).map((pledge) => ({
      commonGoodId: pledge.commonGood.id,
      balance: BigNumber.from(pledge.balance),
    }));
  }
}
