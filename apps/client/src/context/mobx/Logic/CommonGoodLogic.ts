import { BigNumber } from 'ethers';
import {
  AccountConnection,
  CommonGoodContract,
  CommonGoodContractState,
} from '../../../types';
import { lazyObservable } from 'mobx-utils';
import { getPledgesForAddress } from '../../../api/subgraph';
import { AccountStore } from '../Stores';

export function isUserPledger(
  contractAddress: string,
  accountStore: AccountStore
) {
  return lazyObservable<boolean>((sink) => {
    if (accountStore.connection?.account) {
      getPledgesForAddress(accountStore.connection?.account).then((pledges) =>
        sink(
          !!pledges.find((pledge) => pledge.commonGood.id === contractAddress)
        )
      );
    }
  }, false);
}

export function isUserJudge(
  contract: CommonGoodContract,
  accountConnection: AccountConnection
) {
  return contract.judge === accountConnection.account;
}

export function getPercentPledge(
  contract: CommonGoodContractState & CommonGoodContract
) {
  return contract.minPledge.eq(0)
    ? 100
    : contract.totalPledge.mul(100).div(contract.minPledge).toNumber();
}
