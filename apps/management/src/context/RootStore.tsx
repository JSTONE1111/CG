import { makeAutoObservable } from 'mobx';
import { AccountStore, CommonGoodsStore } from '@commongood/shared/stores';
import { env } from '../env';

export class RootStore {
  accountStore = new AccountStore(env);
  commonGoodsStore = new CommonGoodsStore(env.REACT_APP_IPFS_GATEWAY_HOST);
  constructor() {
    makeAutoObservable(this);
  }
}
