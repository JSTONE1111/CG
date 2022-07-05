import Fortmatic from 'fortmatic';
import CoinbaseWalletSDK from '@coinbase/wallet-sdk';
import Web3Modal, { providers } from 'web3modal';
import WalletConnectProvider from '@walletconnect/web3-provider';
import { InterfaceEnv } from '@commongood/interface/schemas';
import { AccountConnection } from '@commongood/shared/web3';
import { ethers } from 'ethers';
import { AccountConnectionAdapter } from '@commongood/shared/stores';

function initWeb3Modal(env: InterfaceEnv) {
  const web3Modal = new Web3Modal({
    network: env.CHAIN_ID === '4' ? 'rinkeby' : 'mainnet',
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
          connector: async () => {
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
          appName: 'CommongGood',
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
            network: env.CHAIN_ID === '4' ? 'rinkeby' : 'mainnet',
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
  if (typeof window === 'undefined') {
    return {
      connect: () => Promise.resolve(null),
    };
  }
  const web3Modal = initWeb3Modal(env);
  return {
    connect: async ({ onProviderCreated }) => {
      const provider = await web3Modal.connect();
      if (onProviderCreated) await onProviderCreated(provider);
      const web3Provider = new ethers.providers.Web3Provider(provider);
      const signer = web3Provider.getSigner();
      const address = await signer.getAddress();
      return new AccountConnection(web3Provider, signer, address);
    },
    connectEager: !!web3Modal.cachedProvider,
  };
}
