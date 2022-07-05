import { PassVerdictsQueryTask } from './queries';
import { AccountStore } from './AccountStore';
import { CommonGoodStore } from './CommonGoodStore';
import { makeAutoObservable } from 'mobx';
import { addressSchema } from '@commongood/shared/schema';

export class VerdictStore {
  task = new PassVerdictsQueryTask();
  commonGoodStore: CommonGoodStore;
  accountStore: AccountStore;

  constructor(commonGoodStore: CommonGoodStore, accountStore: AccountStore) {
    makeAutoObservable(this);
    this.commonGoodStore = commonGoodStore;
    this.accountStore = accountStore;
  }

  get isJudge() {
    return (
      this.accountStore.connection?.account &&
      this.commonGoodStore.commonGood.judge.id.toLowerCase() ===
        this.accountStore.connection.account.toLowerCase()
    );
  }

  get canPassVerdict() {
    return this.isJudge && this.commonGoodStore.commonGood.isWaitingForJudgment;
  }

  passVerdict(winner: string, comment: string) {
    if (
      !this.task.isLoading &&
      this.canPassVerdict &&
      this.accountStore.connection &&
      addressSchema.parse(winner)
    ) {
      this.task.fetch({
        contractAddress: this.commonGoodStore.commonGood.contractAddress,
        accountConnection: this.accountStore.connection,
        args: [winner, comment],
      });
    }
  }
}
