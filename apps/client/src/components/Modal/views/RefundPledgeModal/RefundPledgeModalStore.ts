import { makeAutoObservable } from 'mobx';
import { AccountStore, ObservableCommonGood } from '../../../../context';
import { getAmountFormatter } from '../../../../context/mobx/Logic/PledgeTokenLogic';
import { fromPromise, lazyObservable } from 'mobx-utils';
import { WithdrawPledgeQueryTask } from '../../../../context/mobx/Queries';
import { getRefundPledge } from '../../../../api/subgraph';

export const createRefundPledgeModalStore = (
  commonGood: ObservableCommonGood,
  accountStore: AccountStore
) => {
  const query = new WithdrawPledgeQueryTask();
  // TODO: this should recreate pledge
  return makeAutoObservable({
    get isLoading() {
      return query.isLoading;
    },
    get pledge() {
      return lazyObservable<Awaited<ReturnType<typeof getRefundPledge>>>(
        (sink) => {
          getRefundPledge(commonGood.address).then((data) => sink(data));
        }
      );
    },
    get pledgeAmount() {
      const amount = this.pledge?.amount;
      return (
        amount && getAmountFormatter(commonGood.metadata.contractToken)(amount)
      );
    },
    get ensAddress() {
      const pledger = this.pledge?.pledger;
      const provider = accountStore.connection?.provider;
      return (
        provider && pledger && fromPromise(provider.lookupAddress(pledger))
      );
    },

    withdrawPledge() {
      if (query.isLoading) return;
      const accountConnection = accountStore.connection;
      if (accountConnection) {
        query.fetch({
          accountConnection,
          contractAddress: commonGood.address,
        });
      }
    },
  });
};
