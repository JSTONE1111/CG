import { PledgeToken } from '@commongood/shared/schema';
import { BigNumberish, ethers } from 'ethers';

export const getAmountFormatter =
  ({ decimals, symbol }: PledgeToken, showSymbol = false) =>
  (amount: BigNumberish) =>
    ethers.utils.formatUnits(String(amount), decimals || 0).toLocaleString() +
    `${showSymbol ? ` ${symbol}` : ''}`;
