import { flow, makeAutoObservable } from 'mobx';
import { GetCommonGoodQueryTask } from './queries';

export class CommonGoodStore {
  address: string;
  ipfsGatewayHost: string;
  commonGoodTask: GetCommonGoodQueryTask;

  fetch = flow(function* (this: CommonGoodStore) {
    yield this.commonGoodTask.fetch({
      contractAddress: this.address,
      ipfsGatewayHost: this.ipfsGatewayHost,
    });
  });

  constructor(address: string, ipfsGatewayHost: string) {
    makeAutoObservable(this);
    this.address = address;
    this.ipfsGatewayHost = ipfsGatewayHost;
    this.commonGoodTask = new GetCommonGoodQueryTask();
  }
}
