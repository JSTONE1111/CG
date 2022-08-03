import { GetConversionRateTask } from '@commongood/shared/stores';
import { makeAutoObservable } from 'mobx';
import { utils, BigNumber, BigNumberish } from 'ethers';
import { CurrencyName } from '@commongood/shared/schema';
import { parseNumber, parseWad } from '@commongood/shared/utils';

export class CurrencyStore {
  task = new GetConversionRateTask({ from: 'ETH', to: 'USD' });
  usdPerEth: number;
  constructor(usdPerEth: number) {
    makeAutoObservable(this);
    this.usdPerEth = usdPerEth;
    this.task.onSuccess = async (data) => {
      this.usdPerEth = data;
    };
  }
  fetch() {
    this.task.refetch();
  }

  get weiPerUsd() {
    return Math.round((1 / this.usdPerEth) * 1e18);
  }

  weiToUsd = (wei: BigNumberish) => {
    try {
      return BigNumber.from(wei).div(this.weiPerUsd);
    } catch (e) {
      console.error("Couldn't convert wei amount", wei.toString(), 'to USD', e);
      return BigNumber.from(0);
    }
  };

  toEth = (amount: string) =>
    utils.parseUnits(`${Math.round(parseNumber(amount) * 1e18)}`, 'wei');

  fromUsd = (value: string) => (parseNumber(value) / this.usdPerEth).toString();
  toUsd = (value: string) => (parseNumber(value) * this.usdPerEth).toFixed(2);

  usdToWei = (amount: number | string | undefined, precision = 8) => {
    if (!amount || !this.usdPerEth) return BigNumber.from(0);

    try {
      return parseWad(
        (
          (typeof amount === 'string' ? parseFloat(amount) : amount) /
          this.usdPerEth
        ).toFixed(precision)
      );
    } catch (e) {
      console.error(
        "Couldn't convert USD amount",
        amount.toString(),
        'to wei',
        e
      );
      return BigNumber.from(0);
    }
  };

  wadToCurrency = (amount: BigNumberish, targetCurrency: CurrencyName) => {
    switch (targetCurrency) {
      case 'ETH': {
        return BigNumber.from(amount)
          .div(this.usdPerEth * 100)
          .mul(100);
      }
      case 'USD': {
        return parseWad(this.weiToUsd(amount)?.toString());
      }
    }
  };
}
