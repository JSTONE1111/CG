import { SafeStore } from './SafeStore';
import { CommonGoodsStore } from './CommonGoodsStore';
import { makeAutoObservable } from 'mobx';
import { AccountStore } from './AccountStore';

export class RootStore {
  accountStore = new AccountStore();
  commonGoodsStore = new CommonGoodsStore();
  safeStore = new SafeStore(this);

  constructor() {
    makeAutoObservable(this);
  }
}
