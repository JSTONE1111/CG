// eslint-disable-next-line @nrwl/nx/enforce-module-boundaries
import {
  ChainInstance,
  SupportedChainId,
  getChainIdFromMetamask,
  getNetwork,
} from '@commongood/shared/schema';

export class Chain implements ChainInstance {
  chainId: SupportedChainId;
  constructor(chainId: any) {
    const supportedChainIdOrFalse = getChainIdFromMetamask(chainId);
    if (!supportedChainIdOrFalse) {
      throw new Error(`Unsupported ChainId, ${chainId}`);
    } else {
      this.chainId = supportedChainIdOrFalse;
    }
  }

  toString() {
    return `${this.network}(${this.chainId})`;
  }

  get network() {
    return getNetwork(this.chainId);
  }
}
