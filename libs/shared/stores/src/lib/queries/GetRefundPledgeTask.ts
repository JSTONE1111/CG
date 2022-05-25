import { queryRefundPledge } from '@commongood/shared/subgraph-client';
import { getSubgraphClient } from './getSubgraphClient';
import { QueryTask } from '../QueryTask';

export const getRefundPledge = async (commonGoodAddress: string) => {
  return queryRefundPledge(getSubgraphClient(), {
    variables: { id: commonGoodAddress.toLowerCase() },
  }).then((data) => data.data.pledgeRecord);
};

export class GetRefundPledgeTask extends QueryTask<
  Awaited<ReturnType<typeof getRefundPledge>>,
  Parameters<typeof getRefundPledge>[0]
> {
  queryFn = getRefundPledge;
}
