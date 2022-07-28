import { GetEoaRecordTask } from './queries';
import { makeAutoObservable } from 'mobx';
import { BigNumber } from 'ethers';

interface Resolver {
  address?: string;
}
export class EOAStore {
  resolver: Resolver;
  task = new GetEoaRecordTask();

  constructor(resolver: Resolver) {
    makeAutoObservable(this);
    this.resolver = resolver;
  }

  fetch() {
    if (this.resolver.address && !this.task.isLoading) {
      this.task.reset();
      this.task.fetch(this.resolver.address);
    }
  }

  get pledges() {
    return (this.task.data?.pledges || []).map((pledge) => ({
      commonGoodId: pledge.commonGood.id,
      balance: BigNumber.from(pledge.balance),
    }));
  }
}
