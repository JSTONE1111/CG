import { makeAutoObservable } from 'mobx';
import { CommonGoodStore } from './CommonGoodStore';
import { GetCommonGoodsQueryTask } from './queries';

export class CommonGoodsStore {
  commonGoods: CommonGoodStore[] = [];
  getCommonGoodsTask: GetCommonGoodsQueryTask;

  constructor(ipfsGatewayHost: string) {
    makeAutoObservable(this);
    this.getCommonGoodsTask = new GetCommonGoodsQueryTask(ipfsGatewayHost);
  }
}
