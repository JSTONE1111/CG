import { useQuery } from 'react-query';
import { useRootStore } from '../context';

export function useEnsAddressQuery(address?: string) {
  const { accountStore } = useRootStore();
  const ethersProvider = accountStore.connection?.provider;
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
