import { PledgeToken } from '@commongood/shared/schema';
import { BigNumberish, ethers } from 'ethers';

export const getAmountFormatter =
  (token: PledgeToken) => (amount: BigNumberish) =>
    ethers.utils
      .formatUnits(String(amount), token.decimals || 0)
      .toLocaleString();
