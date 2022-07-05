import { makeAutoObservable } from 'mobx';
import { ethers, Signer } from 'ethers';

export class TransactionStore {
  signer: Signer;
  account: string;

  constructor({
    signer,
    account,
  }: {
    signer: ethers.providers.JsonRpcSigner;
    account: string;
  }) {
    makeAutoObservable(this);
    this.signer = signer;
    this.account = account;
  }
}
