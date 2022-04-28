export enum MetamaskChain {
  mainnet = 1,
  ropsten = 3,
  rinkeby = 4,
  Goerli = 5,
  Kovan = 42,
}

export const supportedChains: MetamaskChain[] = [
  MetamaskChain.mainnet,
  MetamaskChain.ropsten,
  MetamaskChain.rinkeby,
  MetamaskChain.Goerli,
  MetamaskChain.Kovan,
];

export type LocalHost = 'localhost';
export type SupportedChainId = LocalHost | MetamaskChain;

export class Chain {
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
    return this.chainId === 'localhost'
      ? this.chainId
      : {
          [MetamaskChain.mainnet]: 'Mainnet',
          [MetamaskChain.ropsten]: 'Ropsten',
          [MetamaskChain.rinkeby]: 'Rinkeby',
          [MetamaskChain.Goerli]: 'Goerli',
          [MetamaskChain.Kovan]: 'Kovan',
        }[this.chainId];
  }
}

export const getChainIdFromMetamask = (
  chainId: string | number
): SupportedChainId | undefined => {
  if (chainId === 'localhost') {
    return chainId as LocalHost;
  } else if (typeof chainId === 'string') {
    if (chainId.substring(0, 2) === '0x') {
      if (supportedChains.includes(parseInt(chainId.substring(2, 3)))) {
        return parseInt(chainId.substring(2, 3)) as MetamaskChain;
      } else {
        console.warn('unsupported chainId', chainId);
      }
    }
    if (supportedChains.includes(parseInt(chainId))) {
      return parseInt(chainId);
    } else {
      console.warn('unsupported chainId', chainId);
    }
  } else if (typeof chainId === 'number' && supportedChains.includes(chainId)) {
    return chainId as MetamaskChain;
  }
  return;
};
