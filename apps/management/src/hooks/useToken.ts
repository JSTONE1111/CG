import { ethers } from 'ethers';
import * as React from 'react';
import { useWeb3Context } from '../context/Web3Context';
import PledgeTokenAbi from '../artifacts/PledgeToken.abi.json';

export function useToken(address: string) {
  const web3Context = useWeb3Context();
  const provider = web3Context.state.ethersAdapter?.getProvider();

  const [token, setToken] = React.useState<
    | {
        address: string;
        symbol: string;
        decimals: number;
      }
    | undefined
  >();

  React.useEffect(() => {
    (async () => {
      const pledgeToken = new ethers.Contract(
        address,
        PledgeTokenAbi,
        provider
      );
      try {
        setToken({
          address,
          symbol: await pledgeToken.symbol(),
          decimals: await pledgeToken.decimals(),
        });
      } catch (err) {
        console.error(err);
        setToken(undefined);
      }
    })();
  }, [provider, address]);

  return token;
}
