import { makeAutoObservable } from 'mobx';
import { AccountStore } from './Stores/AccountStore';
import { DialogStore } from './DialogStore';

export class RootStore {
  accountStore = new AccountStore();
  dialogStore = new DialogStore();

  constructor() {
    makeAutoObservable(this);
  }
}
