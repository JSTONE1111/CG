import { PledgeToken } from '@commongood/shared/schema';
import { BigNumberish, ethers } from 'ethers';

export const getAmountFormatter =
  (
    { decimals, symbol }: Pick<PledgeToken, 'decimals' | 'symbol'>,
    showSymbol = false
  ) =>
  (amount: BigNumberish) =>
    ethers.utils.formatUnits(String(amount), decimals || 0).toLocaleString() +
    `${showSymbol ? ` ${symbol}` : ''}`;

const currencyFormat = getAmountFormatter({ decimals: 18, symbol: 'Ξ' }, true);
export function formatEthers(amount: BigNumberish) {
  return currencyFormat(amount);
}
