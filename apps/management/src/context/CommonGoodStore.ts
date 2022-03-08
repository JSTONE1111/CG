import { getCommonGood } from '../api/CommonGood';
import { flow, makeAutoObservable } from 'mobx';
import { CGGetResponse } from '../api/types';
import { CommonGoodProcess } from '../generated/subgraph';

export class CommonGoodStore {
  subgraph: Omit<CommonGoodProcess, '__typename'>;
  data?: CGGetResponse;
  refreshing = false;
  error?: unknown;

  constructor(subgraph: CommonGoodProcess) {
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
  updateFromSubgraph = (subgraph: CommonGoodProcess) => {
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
