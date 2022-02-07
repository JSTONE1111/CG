import Safe, {
  SafeFactory,
  SafeAccountConfig,
  EthersAdapter,
  EthSignSignature,
} from '@gnosis.pm/safe-core-sdk';
import SafeServiceClient, {
  SafeMultisigTransactionResponse,
} from '@gnosis.pm/safe-service-client';
import {
  SafeTransaction,
  SafeTransactionDataPartial,
} from '@gnosis.pm/safe-core-sdk-types';
import { ContractNetworksConfig } from '@gnosis.pm/safe-core-sdk';
import { BigNumber, utils } from 'ethers';
import { env } from '../env';

const SAFE_SERVICE_URL =
  env.REACT_APP_SAFE_SERVICE_URL || 'https://safe-transaction.gnosis.io';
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

// TODO - initialize elsewhere
const safeService = new SafeServiceClient(SAFE_SERVICE_URL);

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
    contractNetworks,
  });

  return safeSdk;
}

export async function getSafeDetails(safeSdk: Safe) {
  const owners = await safeSdk.getOwners();
  const threshold = await safeSdk.getThreshold();
  const address = safeSdk.getAddress();
  const balanceWei = await safeSdk.getBalance();
  const balanceEther = balanceWei
    .mul('1000')
    .div(BigNumber.from('1000000000000000000'));
  const balanceEtherFormatted = utils.formatUnits(balanceEther, 3);

  return { address, owners, threshold, balanceEtherFormatted };
}

export async function proposeTransaction(
  safeAddress: string,
  safeTransaction: SafeTransaction,
  safeTxHash: string,
  senderAddress: string
) {
  await safeService.proposeTransaction({
    safeAddress,
    safeTransaction,
    safeTxHash,
    senderAddress,
  });
}

export async function createTransaction(
  safeSdk: Safe,
  transaction: SafeMultisigTransactionResponse
) {
  const safeTransactionData: SafeTransactionDataPartial = {
    to: transaction.to,
    value: transaction.value,
    data: transaction.data!,
    operation: transaction.operation,
    // safeTxGas: transaction.safeTxGas,
    // baseGas: transaction.baseGas,
    // gasPrice: transaction.gasPrice,
    // gasToken: transaction.gasToken,
    // refundReceiver: transaction.refundReceiver,
    nonce: transaction.nonce,
  };
  const safeTransaction = await safeSdk.createTransaction(safeTransactionData);
  return safeTransaction;
}

export async function createApprovalTransaction(
  safeSdk: Safe,
  to: string,
  data: string
) {
  const transaction = {
    to: to,
    value: '0',
    data: data,
  };
  const safeTransaction = await safeSdk.createTransaction(transaction);
  return safeTransaction;
}

export async function createRejectionTransaction(
  safeSdk: Safe,
  to: string,
  data: string
) {
  const safeTransaction = await createApprovalTransaction(safeSdk, to, data);
  const rejectionTransaction = await safeSdk.createRejectionTransaction(
    safeTransaction.data.nonce
  );
  return rejectionTransaction;
}

export async function getTransaction(safeTxHash: string) {
  return await safeService.getTransaction(safeTxHash);
}

export async function getTransactionHash(
  safeSdk: Safe,
  transaction: SafeTransaction
) {
  return safeSdk.getTransactionHash(transaction);
}

export async function getOwnersApproved(safeSdk: Safe, txHash: string) {
  const txData = await getTransaction(txHash);
  const owners = txData.confirmations?.map((c) => c.owner);

  return owners || [];
}

// Off-chain approval
export async function signTransaction(safeSdk: Safe, txHash: string) {
  const signature = await safeSdk.signTransactionHash(txHash);
  return signature;
}

export async function confirmTransaction(txHash: string, data: string) {
  await safeService.confirmTransaction(txHash, data);
}

export async function executeTransaction(
  safeSdk: Safe,
  transaction: SafeMultisigTransactionResponse
) {
  const safeTransaction = await createTransaction(safeSdk, transaction);
  transaction.confirmations!.forEach((confirmation) => {
    const signature = new EthSignSignature(
      confirmation.owner,
      confirmation.signature
    );
    safeTransaction.addSignature(signature);
  });
  const executeTxResponse = await safeSdk.executeTransaction(safeTransaction);
  const receipt = await executeTxResponse.transactionResponse?.wait();

  return receipt;
}
