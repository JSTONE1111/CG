import { makeAutoObservable } from 'mobx';
// eslint-disable-next-line @nrwl/nx/enforce-module-boundaries
import {
  commonGoodCreatePayloadSchema,
  CommonGoodCreatePayload,
} from '@commongood/shared/schema';
import { CreateCommonGoodTask } from './queries';
import { PinataClientParams } from '@commongood/shared/ipfs';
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

  submit = (metadata: Omit<CommonGoodCreatePayload, 'initiator'>) => {
    if (!this.accountStore.connection) {
      throw new Error('Account not connected');
    }
    const { signer, account: address } = this.accountStore.connection;
    this.task.fetch({
      payload: commonGoodCreatePayloadSchema.parse({
        ...metadata,
        initiator: {
          address,
        },
        ...(!metadata.admins || metadata.admins.length === 0
          ? {
              admins: [
                {
                  address,
                },
              ],
            }
          : null),
      }),
      signer,
      clientParams: this.pinataClientParams,
      commonGoodFactoryAddress: this.commonGoodFactoryAddress,
    });
  };

  get address() {
    return this.task.data && this.task.data.address;
  }

  get connected() {
    return this.accountStore.connected;
  }

  get result() {
    if (this.task.data) {
      return {
        receipt: this.task.data,
        event: this.task.data.args,
      };
    } else if (this.task.error) {
      return {
        failedMessage: `${this.task.error}`,
      };
      // if (typeof this.task.error === 'object' && 'message' in this.task.error) {
      //   return this.task.error['message'] as unknown as string;
      // }
    }
    return null;
  }
}
