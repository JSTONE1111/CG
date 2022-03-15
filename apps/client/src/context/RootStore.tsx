import { makeAutoObservable } from 'mobx';
import { DialogStore } from './DialogStore';

export class RootStore {
  dialogStore = new DialogStore();
  constructor() {
    makeAutoObservable(this);
  }
}
