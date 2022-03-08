import { makeAutoObservable } from 'mobx';
import { CommonGoodProcess } from '../generated/subgraph';
import { CommonGoodStore } from './CommonGoodStore';

export class CommonGoodsStore {
  commonGoods: CommonGoodStore[] = [];
  _loading = false;
  error?: unknown;
  constructor() {
    makeAutoObservable(this);
  }
  setLoading(newValue: boolean) {
    this._loading = newValue;
  }
  get loading() {
    return this._loading;
  }
  updateFromSubgraph = (subscription: {
    subgraphCommonGoods: CommonGoodProcess[];
    error: unknown;
    loading: boolean;
  }) => {
    this.setLoading(subscription.loading);
    this.error = subscription.error;
    subscription.subgraphCommonGoods.forEach((subgraphCG) => {
      const found = this.commonGoods.find(
        (cg) => cg.subgraph.contractAddress === subgraphCG.contractAddress
      );
      if (found) {
        found.updateFromSubgraph(subgraphCG);
      } else {
        this.commonGoods.push(new CommonGoodStore(subgraphCG));
      }
    });
  };
  getCommonGood = (id?: string) =>
    (id && this.commonGoods.find((cg) => cg.subgraph.id === id)) || undefined;
}
