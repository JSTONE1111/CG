import { CommonGoodRecord } from '@commongood/shared/schema';
import { makeAutoObservable } from 'mobx';
import { GetCommonGoodMetadataTask } from './queries';

export class CommonGoodItemStore {
  getMetadataTask: GetCommonGoodMetadataTask;
  record: CommonGoodRecord;
  constructor(record: CommonGoodRecord, ipfsGatewayHost: string) {
    makeAutoObservable(this);
    this.record = record;
    this.getMetadataTask = new GetCommonGoodMetadataTask({
      record,
      ipfsGatewayHost,
    });
  }
  get address() {
    return this.record.contractAddress;
  }
}
