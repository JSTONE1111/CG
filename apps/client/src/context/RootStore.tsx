import { makeAutoObservable } from 'mobx';
import { AccountStore } from '@commongood/shared/stores';
import { DialogStore } from './DialogStore';
import { env } from '../env';

export class RootStore {
  accountStore = new AccountStore(env);
  dialogStore = new DialogStore();

  constructor() {
    makeAutoObservable(this);
  }
}
