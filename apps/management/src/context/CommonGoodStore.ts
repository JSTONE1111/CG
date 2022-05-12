import { getCommonGood } from '../api/CommonGood';
import { flow, makeAutoObservable } from 'mobx';
import { CGGetResponse } from '../api/types';
import { CommonGoodRecord } from '../generated/subgraph';

export class CommonGoodStore {
  subgraph: Omit<CommonGoodRecord, '__typename'>;
  data?: CGGetResponse;
  refreshing = false;
  error?: unknown;

  constructor(subgraph: CommonGoodRecord) {
    makeAutoObservable(this);
    this.subgraph = subgraph;
  }
  refresh = flow(function* (this: CommonGoodStore) {
    if (!this.refreshing) {
      this.refreshing = true;
      try {
        this.data = yield getCommonGood(this.subgraph.contractAddress);
      } catch (error) {
        this.error = error;
      }
      this.refreshing = false;
    }
  });
  updateFromSubgraph = (subgraph: CommonGoodRecord) => {
    this.subgraph = subgraph;
  };
  get prettyStatus() {
    return {
      refreshing: this.refreshing,
      data: this.data,
      subgraph: this.subgraph,
    };
  }
}
