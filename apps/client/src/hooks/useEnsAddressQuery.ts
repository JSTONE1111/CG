import * as React from 'react';
import { useQuery } from 'react-query';
import { Web3Context } from '../context';

export function useEnsAddressQuery(address?: string) {
  const { context: web3Context } = React.useContext(Web3Context);
  const ethersProvider = web3Context.library;
  const result = useQuery(['ens-lookup', address], async () => {
    if (ethersProvider && address) {
      const name = await ethersProvider.lookupAddress(address);
      if (name) {
        return { isEns: true, address: name };
      }
    }
    return { isEns: false, address };
  });
  return result;
}
