import Fortmatic from 'fortmatic';
import CoinbaseWalletSDK from '@coinbase/wallet-sdk';
import Web3Modal, { providers } from 'web3modal';
import WalletConnectProvider from '@walletconnect/web3-provider';
import { InterfaceEnv } from '@commongood/interface/schemas';
import {
  AccountConnection,
  parseChainIdInt,
  NETWORKS,
} from '@commongood/shared/web3';
import { ethers } from 'ethers';
import { AccountConnectionAdapter } from '@commongood/shared/stores';
import { Web3Provider } from '@ethersproject/providers';

function initWeb3Modal(env: InterfaceEnv) {
  const network = env.CHAIN_ID === '4' ? 'rinkeby' : 'mainnet';
  const web3Modal = new Web3Modal({
    network,
    cacheProvider: true,
    providerOptions: {
      ...(!window.ethereum && {
        'custom-metamask': {
          display: {
            logo: providers.METAMASK.logo,
            name: 'Install MetaMask',
            description: 'Connect to your MetaMask wallet',
          },
          package: {},
          connector: () => {
            window.open('https://metamask.io');
            throw new Error('MetaMask not installed');
          },
        },
      }),
      walletconnect: {
        package: WalletConnectProvider,
        options: {
          infuraId: env.INFURA_ID,
        },
      },
      coinbasewallet: {
        package: CoinbaseWalletSDK, // Required
        options: {
          appName: 'CommonGood',
          chainId: parseInt(env.CHAIN_ID, 10),
          infuraId: env.INFURA_ID,
          rpc:
            env.CHAIN_ID === '4'
              ? `https://rinkeby.infura.io/v3/${env.INFURA_ID}`
              : `https://mainnet.infura.io/v3/${env.INFURA_ID}`,
          darkMode: false,
        },
      },
      ...(env.FORTMATIC_API_KEY && {
        fortmatic: {
          package: Fortmatic, // required
          options: {
            key: env.FORTMATIC_API_KEY, // required
            network,
          },
        },
      }),
    },
  });

  return web3Modal;
}

export function createConnectionAdapter(
  env: InterfaceEnv
): AccountConnectionAdapter {
  const supportedChainId = parseChainIdInt(env.CHAIN_ID);
  const supportedChain = Object.values(NETWORKS).find(
    (v) => v.chainId === supportedChainId
  )!;

  if (typeof window === 'undefined') {
    return {
      connect: () => Promise.resolve(null),
      onDisconnected: () => Promise.resolve(),
      supportedChainId,
      supportedChain,
    };
  }
  const web3Modal = initWeb3Modal(env);
  let web3Provider: Web3Provider;
  return {
    connect: async ({ onProviderCreated }) => {
      const provider = await web3Modal.connect();
      if (onProviderCreated) await onProviderCreated(provider);
      web3Provider = new ethers.providers.Web3Provider(provider);
      const signer = web3Provider.getSigner();
      const address = await signer.getAddress();
      return new AccountConnection(web3Provider, signer, address);
    },
    connectEager: !!web3Modal.cachedProvider,
    onDisconnected: () => {
      console.log('clearing cache provider');
      web3Modal.clearCachedProvider();
    },
    requestChangeNetwork() {
      web3Provider?.send('wallet_switchEthereumChain', [
        { chainId: `0x${supportedChainId}` },
      ]);
    },
    supportedChainId,
    supportedChain,
  };
}
