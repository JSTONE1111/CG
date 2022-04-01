import { PledgeTokenInfo } from './api/types';
declare global {
  interface Window {
    env: any;
  }
}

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

  toString() {
    return `${this.network}(${this.chainId})`;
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

export type EnvType = {
  REACT_APP_API_URL: string;
  REACT_APP_CLIENT_URL: string;
  REACT_APP_API_URL_CHAIN_ID: string;
  REACT_APP_COMMON_GOOD_FACTORY_ADDRESS: string;
  REACT_APP_SAFE_SERVICE_URL: string;
  REACT_APP_SAFE_MASTER_COPY: string;
  REACT_APP_SAFE_MULTI_SEND: string;
  REACT_APP_SAFE_PROXY: string;
  REACT_APP_COMMON_GOOD_PLEDGE_TOKEN_ADDRESS: string;
  REACT_APP_SUBGRAPH_URL: string;
  chain: Chain;
  pledgeTokens: PledgeTokenInfo[];
};

export const env: EnvType = {
  ...process.env,
  ...window.env,
  chain: new Chain(process.env.REACT_APP_API_URL_CHAIN_ID),
  pledgeTokens: [
    {
      address: '0x4DBCdF9B62e891a7cec5A2568C3F4FAF9E8Abe2b',
      symbol: 'USDC',
      decimals: 6,
    },
  ],
};
