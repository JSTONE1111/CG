import { JsonRpcSigner } from '@ethersproject/providers';
import { ethers } from 'ethers';
import { errorCodes } from 'eth-rpc-errors';

export class AccountConnection {
  provider: ethers.providers.Web3Provider;
  signer: JsonRpcSigner;
  account: string;

  constructor(
    provider: ethers.providers.Web3Provider,
    signer: JsonRpcSigner,
    account: string
  ) {
    this.provider = provider;
    this.signer = signer;
    this.account = account;
  }

  get chainId() {
    return this.provider?.network.chainId;
  }

  get ensAddress() {
    return this.provider?.network.ensAddress;
  }

  get network() {
    return this.provider.network;
  }

  get networkName() {
    return this.provider?.network.name;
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
    await provider.ready;
    return new AccountConnection(provider, signer, account);
  }
  return undefined;
};

export const isUserRejectedRequestError = (error: unknown) =>
  !!error &&
  typeof error === 'object' &&
  'code' in error &&
  error['code'] === errorCodes.provider.userRejectedRequest;
