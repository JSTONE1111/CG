import { queryPledgesForAddress } from '@commongood/shared/subgraph-client';
import { QueryTask } from '../QueryTask';
import { getSubgraphClient } from './getSubgraphClient';

export const getPledgesForAddress = async (address: string) =>
  queryPledgesForAddress(getSubgraphClient(), {
    variables: { address },
  }).then((response) => response.data.pledgeRecords);

export class GetPledgesForAddressTask extends QueryTask<
  Awaited<ReturnType<typeof getPledgesForAddress>>,
  Parameters<typeof getPledgesForAddress>[0]
> {
  queryFn = getPledgesForAddress;
}
