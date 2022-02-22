import * as React from 'react';
import { Web3Context, CommonGoodContext } from '../context';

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
