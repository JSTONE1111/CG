import { getSubgraphClient } from './subgraphClient';
import { queryPledgesForAddress } from './generated';

export const getPledgesForAddress = async (address: string) =>
  queryPledgesForAddress(getSubgraphClient(), {
    variables: { address },
  }).then((response) => response.data.pledgeRecords);
