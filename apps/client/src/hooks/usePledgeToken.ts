import * as React from 'react';
import { CommonGoodContext } from '../context/CommonGoodContext';

export function usePledgeToken() {
  const commonGood = React.useContext(CommonGoodContext);
  return commonGood?.data?.pledgeToken;
}
