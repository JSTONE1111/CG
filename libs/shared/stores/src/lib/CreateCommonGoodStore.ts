import { makeAutoObservable } from 'mobx';
// eslint-disable-next-line @nrwl/nx/enforce-module-boundaries
import { PinataClientParams } from '@commongood/shared/ipfs';
// eslint-disable-next-line @nrwl/nx/enforce-module-boundaries
import {
  CreateCommonGoodFormSubmit,
  CreateCommonGoodFormSubmitSchema,
} from '@commongood/shared/schema';
import { CreateCommonGoodTask } from './queries';
import { AccountStore } from './AccountStore';

export class CreateCommonGoodStore {
  task = new CreateCommonGoodTask();
  private pinataClientParams: PinataClientParams;
  private commonGoodFactoryAddress: string;
  accountStore: AccountStore;

  constructor(
    accountStore: AccountStore,
    pinataClientParams: PinataClientParams,
    commonGoodFactoryAddress: string
  ) {
    makeAutoObservable(this);
    this.accountStore = accountStore;
    this.pinataClientParams = pinataClientParams;
    this.commonGoodFactoryAddress = commonGoodFactoryAddress;
  }

  submit = (form: CreateCommonGoodFormSubmit) => {
    if (!this.accountStore.connection) return;
    const { signer, account: from } = this.accountStore.connection;
    this.task.fetch({
      ...CreateCommonGoodFormSubmitSchema.parse({
        ...form,
        initiator: {
          ...form.initiator,
          address: from,
        },
        ...((form.projectChannel &&
          form.projectChannel.length > 0 && {
            projectChannel: form.projectChannel,
          }) ||
          null),
      }),
      signer,
      from,
      clientParams: this.pinataClientParams,
      commonGoodFactoryAddress: this.commonGoodFactoryAddress,
    });
  };

  get address() {
    return this.task.data && this.task.data;
  }

  get connected() {
    return this.accountStore.connected;
  }

  get result() {
    if (this.task.isSuccess) {
      return `New CG deployed in address ${this.address}`;
    } else if (this.task.error) {
      return `${this.task.error}`;
      // if (typeof this.task.error === 'object' && 'message' in this.task.error) {
      //   return this.task.error['message'] as unknown as string;
      // }
    }
    return null;
  }
}
