import Safe, {
  SafeFactory,
  SafeAccountConfig,
  EthersAdapter,
} from '@gnosis.pm/safe-core-sdk';
//import  SafeTransactionDataPartial  from '@gnosis.pm/safe-core-sdk';
//import {SafeTransactionDataPartial} from '@gnosis.pm/safe-core-sdk';
import { SafeTransaction } from '@gnosis.pm/safe-core-sdk-types';
import { BigNumber, utils } from 'ethers';
import { ContractNetworksConfig } from '@gnosis.pm/safe-core-sdk';
import { env } from '../env';
import { log } from '../utils';

const SAFE_MASTER_COPY = env.REACT_APP_SAFE_MASTER_COPY || '';
const SAFE_MULTI_SEND = env.REACT_APP_SAFE_MULTI_SEND || '';
const SAFE_PROXY = env.REACT_APP_SAFE_PROXY || '';

// For local debug purposes
const contractNetworks: ContractNetworksConfig = {
  '1337': {
    multiSendAddress: SAFE_MULTI_SEND,
    safeMasterCopyAddress: SAFE_MASTER_COPY,
    safeProxyFactoryAddress: SAFE_PROXY,
  },
};

export async function deployNewSafe(
  ethersAdapter: EthersAdapter,
  owners: string[],
  threshold: number
): Promise<Safe> {
  const safeFactory = await SafeFactory.create({
    ethAdapter: ethersAdapter,
    contractNetworks,
  });
  const safeAccountConfig: SafeAccountConfig = { owners, threshold };
  const safeSdk: Safe = await safeFactory.deploySafe(safeAccountConfig);

  return safeSdk;
}

export async function connectExistingSafe(
  ethersAdapter: EthersAdapter,
  safeAddress: string
) {
  const safeSdk: Safe = await Safe.create({
    ethAdapter: ethersAdapter,
    safeAddress,
  });

  return safeSdk;
}

export async function getSafeDetails(safeSdk: Safe) {
  const owners = await safeSdk.getOwners();
  const threshold = await safeSdk.getThreshold();
  const address = await safeSdk.getAddress();
  const balanceWei = await safeSdk.getBalance();
  const balanceEther = balanceWei
    .mul('1000')
    .div(BigNumber.from('1000000000000000000'));
  const balanceEtherFormatted = utils.formatUnits(balanceEther, 3);

  return { address, owners, threshold, balanceEtherFormatted };
}

export async function createTransaction(
  safeSdk: Safe,
  to: string,
  value: string,
  data: string
) {
  const valueWei = utils.parseEther(value).toString();
  const safeTransactions = [
    {
      to: to,
      value: valueWei.toString(),
      data: data,
    },
  ];
  let safeTransaction: SafeTransaction | null = null;
  try {
    safeTransaction = await safeSdk.createTransaction(safeTransactions[0]);
  } catch (err) {
    log('createTransaction failed:', err);
  }

  return safeTransaction;
}

export async function getOwnersApproved(
  safeSdk: Safe,
  transaction: SafeTransaction
) {
  const txHash = await safeSdk.getTransactionHash(transaction);
  const owners = await safeSdk.getOwnersWhoApprovedTx(txHash);

  return owners;
}

export async function approveTransaction(
  safeSdk: Safe,
  transaction: SafeTransaction
) {
  const signature = await safeSdk.signTransaction(transaction);

  return signature;
}

export async function executeTransaction(
  safeSdk: Safe,
  transaction: SafeTransaction
) {
  const executeTxResponse = await safeSdk.executeTransaction(transaction);
  const receipt = await executeTxResponse.transactionResponse?.wait();

  return receipt;
}
