import { makeAutoObservable } from 'mobx';
import {
  AccountStore,
  Chain,
  CreateCommonGoodStore,
  CommonGoodsStore,
  CreateConnectionParams,
} from '@commongood/shared/stores';
import Web3Modal from 'web3modal';
import { ethers } from 'ethers';
import { getChainIdFromMetamask } from '@commongood/shared/schema';
import { InterfaceEnv } from '@commongood/interface/schemas';
import {
  serializeQueries,
  SubgraphQueries,
  SerializedSubgraphQueries,
} from '@commongood/shared/subgraph-client';
import { enableStaticRendering } from 'mobx-react-lite';
import { AccountConnection } from '@commongood/shared/web3';
import { initWeb3Modal } from './web3Modal';
import { createConnectionAdapter } from './connectionAdapter';

// there is no window object on the server
enableStaticRendering(typeof window === 'undefined');

declare global {
  interface Window {
    rootStore?: RootStore;
  }
}

export type RootStoreSettings = {
  env: InterfaceEnv;
};

export class RootStore {
  commonGoodsStore = new CommonGoodsStore(this);
  queries: SerializedSubgraphQueries;
  accountStore: AccountStore;
  // dialogStore = new DialogStore();
  env: InterfaceEnv;

  constructor({ env }: RootStoreSettings) {
    makeAutoObservable(this);
    this.env = env;
    this.queries = serializeQueries({});

    this.accountStore = new AccountStore(
      {
        supportedChain: new Chain(env.CHAIN_ID),
      },
      createConnectionAdapter(env)
    );

    if (typeof window !== 'undefined') {
      window.rootStore = this;
    }
  }

  hydrate(initialData: SubgraphQueries) {
    this.queries = serializeQueries(initialData);
  }

  get createCommonGoodStore() {
    return new CreateCommonGoodStore(
      this.accountStore,
      {
        pinataApiKey: this.env.PINATA_API_KEY,
        pinataSecretApiKey: this.env.PINATA_SECRET_API_KEY,
      },
      this.env.COMMON_GOOD_FACTORY_ADDRESS
    );
  }
  get supportedChain() {
    const supportedChain = getChainIdFromMetamask(this.env.CHAIN_ID);
    if (!supportedChain) {
      throw new Error(`Unsupported ChainId, ${this.env.CHAIN_ID}`);
    }
    return new Chain(supportedChain);
  }

  get commonGoodStore() {
    return this.commonGoodsStore.commonGoodStore;
  }
}
