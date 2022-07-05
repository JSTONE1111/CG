// eslint-disable-next-line @nrwl/nx/enforce-module-boundaries
import { ChainInstance, getNetwork } from '@commongood/shared/schema';

export class Chain implements ChainInstance {
  chainId: string;
  constructor(supportedChain: string) {
    this.chainId = supportedChain;
  }

  toString() {
    return `${this.network}(${this.chainId})`;
  }

  get network() {
    return getNetwork(this.chainId);
  }
}
