import * as React from 'react';
import { CommonGoodContext } from '../context/CommonGoodContext';

export type PledgeToken = {
  address: string;
  symbol: string;
  decimals: number;
};

export function usePledgeToken() {
  const commonGood = React.useContext(CommonGoodContext);
  return commonGood?.data?.pledgeToken;
}
