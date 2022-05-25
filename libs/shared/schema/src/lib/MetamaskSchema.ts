import { z } from 'zod';

export enum MetamaskChainId {
  mainnet = '0x1',
  ropsten = '0x3',
  rinkeby = '0x4',
  goerli = '0x5',
  kovan = '0x42',
}
export const MetamaskChainSchema = z.nativeEnum(MetamaskChainId);

export const localHostSchema = z.literal('localhost');

export const SupportedChainIdSchema = z.union([
  localHostSchema,
  MetamaskChainSchema,
]);
export type LocalHostType = z.infer<typeof localHostSchema>;
export type SupportedChainId = z.infer<typeof SupportedChainIdSchema>;

export const ChainNetworkSchema = z.union([
  localHostSchema,
  z.literal('Mainnet'),
  z.literal('Ropsten'),
  z.literal('Rinkeby'),
  z.literal('Goerli'),
  z.literal('Kovan'),
]);
export type ChainNetwork = z.infer<typeof ChainNetworkSchema>;

export const getChainIdFromMetamask = (
  chainId: unknown
): SupportedChainId | undefined => {
  if (chainId === 'localhost') {
    return chainId as LocalHostType;
  } else if (typeof chainId === 'string' && chainId.substring(0, 2) === '0x') {
    switch (chainId) {
      case MetamaskChainId.mainnet: {
        return MetamaskChainId.mainnet;
      }
      case MetamaskChainId.rinkeby: {
        return MetamaskChainId.rinkeby;
      }
      case MetamaskChainId.ropsten: {
        return MetamaskChainId.ropsten;
      }
      case MetamaskChainId.goerli: {
        return MetamaskChainId.goerli;
      }
      case MetamaskChainId.kovan: {
        return MetamaskChainId.goerli;
      }
      default: {
        console.warn('unsupported chainId', chainId);
        break;
      }
    }
  } else if (
    [
      MetamaskChainId.mainnet,
      MetamaskChainId.ropsten,
      MetamaskChainId.rinkeby,
      MetamaskChainId.goerli,
      MetamaskChainId.kovan,
    ]
      .map((s) => s.substring(2))
      .includes(`${chainId}`)
  ) {
    return `0x${chainId}` as MetamaskChainId;
  }
  return;
};

export const getNetwork = (chainId: SupportedChainId): ChainNetwork => {
  if (chainId === 'localhost') return chainId;
  switch (chainId) {
    case MetamaskChainId.mainnet:
      return 'Mainnet';
    case MetamaskChainId.ropsten:
      return 'Ropsten';
    case MetamaskChainId.rinkeby:
      return 'Rinkeby';
    case MetamaskChainId.goerli:
      return 'Goerli';
    case MetamaskChainId.kovan:
      return 'Kovan';
  }
};
