import { flow, makeAutoObservable } from 'mobx';
import { GetCommonGoodQueryTask } from '../Queries';

export class CommonGoodStore {
  address: string;
  commonGoodTask: GetCommonGoodQueryTask;

  fetch = flow(function* (this: CommonGoodStore) {
    yield this.commonGoodTask.fetch({
      contractAddress: this.address,
    });
  });

  constructor(address: string) {
    makeAutoObservable(this);
    this.address = address;
    this.commonGoodTask = new GetCommonGoodQueryTask();
  }
}
