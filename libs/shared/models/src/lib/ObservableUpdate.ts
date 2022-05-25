import { makeAutoObservable } from 'mobx';

export class ObservableUpdate {
  constructor() {
    makeAutoObservable(this);
  }
}
