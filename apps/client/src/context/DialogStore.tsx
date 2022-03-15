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

  show(dialog: DialogType) {
    this.dialog = dialog;
    this.open = true;
  }

  close() {
    this.open = false;
    this.dialog = undefined;
  }
}
