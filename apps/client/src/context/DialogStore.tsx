import { makeAutoObservable } from 'mobx';

export enum DialogType {
  WRONG_NETWORK = 'wrong_network',
}

export class DialogStore {
  dialog?: DialogType;
  open = false;

  constructor() {
    makeAutoObservable(this);
  }

  close() {
    this.open = false;
    this.dialog = undefined;
  }

  show(dialog: DialogType) {
    this.dialog = dialog;
    this.open = true;
  }
}
