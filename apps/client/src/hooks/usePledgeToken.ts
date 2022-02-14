import * as React from 'react';
import { CommonGoodContext } from '../context/CommonGoodContext';
import { Web3Context } from '../web3';

export function usePledgeToken() {
  const commonGood = React.useContext(CommonGoodContext);
  const { getPledgeToken } = React.useContext(Web3Context);
  const [pledgeToken, setPledgeToken] = React.useState<
    | {
        address: string;
        symbol: string;
        decimals: number;
      }
    | undefined
  >(commonGood?.data?.pledgeToken);

  React.useEffect(() => {
    (async () => {
      if (commonGood.address) {
        setPledgeToken(await getPledgeToken(commonGood.address));
      }
    })();
  }, [commonGood.address, getPledgeToken]);

  return pledgeToken;
}
