import { makeAutoObservable } from 'mobx';
import {
  AccountStore,
  CreateCommonGoodStore,
  CommonGoodsStore,
} from '@commongood/shared/stores';
import { InterfaceEnv } from '@commongood/interface/schemas';
import {
  createSerializeQueries,
  SubgraphQueries,
  SerializedSubgraphQueries,
} from '@commongood/shared/subgraph-client';
import { enableStaticRendering } from 'mobx-react-lite';
import { createConnectionAdapter } from './connectionAdapter';
import { DebuggerHelper } from './DebuggerHelper';
import { FormatterStore } from './FormatterStore';
import { CurrencyStore } from './CurrencyStore';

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
  serializedQueries: SerializedSubgraphQueries;
  commonGoodsStore = new CommonGoodsStore(this);
  accountStore: AccountStore;
  // dialogStore = new DialogStore();
  env: InterfaceEnv;
  debugger = new DebuggerHelper(this);
  formatter = new FormatterStore(this);

  constructor({ env }: RootStoreSettings) {
    makeAutoObservable(this);
    this.env = env;
    this.serializedQueries = createSerializeQueries({});

    this.accountStore = new AccountStore(createConnectionAdapter(env));

    if (typeof window !== 'undefined') {
      window.rootStore = this;
    }
  }

  hydrate(initialData: SubgraphQueries) {
    this.serializedQueries = createSerializeQueries(initialData);
  }

  get createCommonGoodStore() {
    return new CreateCommonGoodStore(
      this.accountStore,
      {
        pinataApiKey: this.env.PINATA_API_KEY,
        pinataSecretApiKey: this.env.PINATA_SECRET_API_KEY,
        environment: this.env.ENVIRONMENT,
      },
      this.env.COMMON_GOOD_FACTORY_ADDRESS
    );
  }

  get commonGoodStore() {
    return this.commonGoodsStore.commonGoodStore;
  }

  get conversionRate() {
    return this.serializedQueries.CommonGoodPage?.bundles.find(
      (a) => a.id === '1'
    )?.ethPrice;
  }

  get currencyStore() {
    const { conversionRate } = this;
    if (conversionRate) {
      return new CurrencyStore(conversionRate);
    }
    return;
  }
}
