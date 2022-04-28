import { BigNumberish, ethers } from 'ethers';
import { PledgeToken } from '../../../types';

export const getAmountFormatter =
  (token: PledgeToken) => (amount: BigNumberish) =>
    ethers.utils
      .formatUnits(String(amount), token.decimals || 0)
      .toLocaleString();
