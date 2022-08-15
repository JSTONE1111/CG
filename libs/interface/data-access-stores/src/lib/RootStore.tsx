import { makeAutoObservable, reaction } from 'mobx';
import {
  AccountStore,
  CreateCommonGoodStore,
  CommonGoodsStore,
  SubgraphStore,
  QueriesStoreHydrate,
  EOAStore,
} from '@commongood/shared/stores';
import { InterfaceEnv } from '@commongood/interface/schemas';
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
  commonGoodsStore: CommonGoodsStore;
  accountStore: AccountStore;
  subgraphStore = new SubgraphStore({}, this);
  // dialogStore = new DialogStore();
  env: InterfaceEnv;
  debugger = new DebuggerHelper(this);
  formatter = new FormatterStore(this);
  eoaStore = new EOAStore(this);

  private _unsubscribeAddressUpdates?: () => void;

  constructor({ env }: RootStoreSettings) {
    makeAutoObservable(this);
    this.env = env;
    this.commonGoodsStore = new CommonGoodsStore(this);
    this.accountStore = new AccountStore(createConnectionAdapter(env));

    if (typeof window !== 'undefined') {
      window.rootStore = this;
    }
    this._unsubscribeAddressUpdates = reaction(
      () => this.accountStore.connection?.account,
      (current, previous) => {
        if (current && current !== previous) {
          this.eoaStore.fetch();
        }
      }
    );
  }

  dispose() {
    if (this._unsubscribeAddressUpdates) {
      this._unsubscribeAddressUpdates();
    }
  }

  hydrate(initialData: QueriesStoreHydrate) {
    this.subgraphStore.hydrate(initialData);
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
    return this.subgraphStore.CommonGoodPage?.bundles.find((a) => a.id === '1')
      ?.ethPrice;
  }

  get currencyStore() {
    const { conversionRate } = this;
    if (conversionRate) {
      return new CurrencyStore(conversionRate);
    }
    return;
  }
  get userAddress() {
    return this.accountStore.connection?.account;
  }
}
