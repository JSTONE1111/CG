import { JsonRpcSigner } from '@ethersproject/providers';
import { EthersAdapter } from '@gnosis.pm/safe-core-sdk';
import { ethers } from 'ethers';
import { errorCodes } from 'eth-rpc-errors';
export class AccountConnection {
  provider: ethers.providers.Web3Provider;
  signer: JsonRpcSigner;
  account: string;
  ethersAdapter: EthersAdapter;

  constructor(
    provider: ethers.providers.Web3Provider,
    signer: JsonRpcSigner,
    account: string,
    ethersAdapter: EthersAdapter
  ) {
    this.provider = provider;
    this.signer = signer;
    this.account = account;
    this.ethersAdapter = ethersAdapter;
  }
  get network() {
    return this.provider.network;
  }
  get networkName() {
    return this.provider?.network.name;
  }
  get chainId() {
    return this.provider?.network.chainId;
  }
  get ensAddress() {
    return this.provider?.network.ensAddress;
  }
}

export const connect = async () => {
  if (window.ethereum) {
    // @ts-ignore
    await window.ethereum.request({ method: 'eth_requestAccounts' });
    // @ts-ignore
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    const signer = await provider.getSigner();
    const account = await signer.getAddress();
    const ethersAdapter = new EthersAdapter({ ethers, signer });
    await provider.ready;
    return new AccountConnection(provider, signer, account, ethersAdapter);
  }
  return undefined;
};

export const isUserRejectedRequestError = (error: unknown) =>
  !!error &&
  typeof error === 'object' &&
  'code' in error &&
  error['code'] === errorCodes.provider.userRejectedRequest;
